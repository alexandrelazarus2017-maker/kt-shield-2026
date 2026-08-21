import "dotenv/config";
import express, { type Request } from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { registerMetaWebhookRoutes } from "../metaWebhook";
import { registerMercadoPagoWebhookRoutes } from "../mercadoPagoWebhook";
import { registerMercadoLivreRoutes } from "../mercadoLivreIntegration";
import { ENV } from "./env";
import { canActivateProduction, getLaunchConfig } from "../launchConfig";
import { handleContentWindowReport, handleContentWindowSchedule } from "../contentWindowSchedule";
import { handleThreatIntelligenceCycle } from "../threatIntelligenceSchedule";

type RequestWithRawBody = Request & { rawBody?: Buffer };

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  const launch = getLaunchConfig();
  const productionReady = canActivateProduction(launch);
  // Preserve the exact byte sequence used by Meta to sign webhook deliveries.
  // Other API routes remain on the normal JSON parsing path.
  app.use(express.json({
    limit: "50mb",
    verify: (req, _res, buffer) => {
      const request = req as unknown as RequestWithRawBody;
      if (request.originalUrl?.split("?")[0] === "/api/meta/webhook") {
        request.rawBody = Buffer.from(buffer);
      }
    },
  }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  registerStorageProxy(app);
  registerOAuthRoutes(app);
  registerMetaWebhookRoutes(app, {
    verifyToken: process.env.META_WEBHOOK_VERIFY_TOKEN,
    appSecret: process.env.META_APP_SECRET,
    persistEvents: ENV.metaPersistEvents,
    processingEnabled: ENV.metaProcessingEnabled,
    controlPlaneApproved: ENV.metaControlPlaneApproved,
    launchReady: productionReady,
  });
  registerMercadoPagoWebhookRoutes(app, {
    webhookSecret: ENV.mercadoPagoWebhookSecret,
    accessToken: ENV.mercadoPagoAccessToken,
    processingEnabled: ENV.mercadoPagoProcessingEnabled,
    launchReady: productionReady,
    recordEventReceipts: productionReady,
    requireWebhookSecret: ENV.isProduction,
  });
  registerMercadoLivreRoutes(app, {
    clientId: process.env.MERCADO_LIVRE_CLIENT_ID,
    clientSecret: process.env.MERCADO_LIVRE_CLIENT_SECRET,
    redirectUri: process.env.MERCADO_LIVRE_REDIRECT_URI,
    apiBaseUrl: process.env.MERCADO_LIVRE_API_BASE_URL,
    authBaseUrl: process.env.MERCADO_LIVRE_AUTH_BASE_URL,
    enabled: process.env.MERCADO_LIVRE_PROCESSING_ENABLED === "true" && process.env.MERCADO_LIVRE_CONTROL_PLANE_APPROVED === "true" && productionReady,
  });
  app.post("/api/scheduled/content-window", handleContentWindowSchedule);
  app.post("/api/scheduled/content-window-report", handleContentWindowReport);
  app.post("/api/scheduled/threat-intelligence", handleThreatIntelligenceCycle);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
