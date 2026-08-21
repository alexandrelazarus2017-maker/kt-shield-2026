/* Sentinel Atelier: dark graphite shell with cyan precision and amber action signal. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import React, { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import OwnerLogin from "./pages/OwnerLogin";
import { secondaryRouteLoaders } from "./secondaryRouteLoaders";

const Privacy = lazy(secondaryRouteLoaders.privacy);
const ShowcaseControlPlane = lazy(secondaryRouteLoaders.showcaseControlPlane);
const Contract = lazy(secondaryRouteLoaders.contract);
const StressTest = lazy(secondaryRouteLoaders.stressTest);
const ClientPortal = lazy(secondaryRouteLoaders.clientPortal);
const MetaInbox = lazy(secondaryRouteLoaders.metaInbox);
const ContentHub = lazy(secondaryRouteLoaders.contentHub);

function RouteLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#080a0c] px-6 text-center text-slate-100">
      <p role="status" aria-live="polite" className="text-sm font-medium tracking-wide text-cyan-200">
        Carregando página…
      </p>
    </main>
  );
}

export function AppRoutes({ location }: { location?: string }) {
  // make sure to consider if you need authentication for certain routes
  return (
    <Suspense fallback={<RouteLoading />}>
      <Switch location={location}>
        <Route path="/" component={Home} />
        <Route path="/privacidade" component={Privacy} />
        <Route path="/contrato-ktshield" component={Contract} />
        <Route path="/teste-de-stress" component={StressTest} />
        <Route path="/minha-avaliacao" component={ClientPortal} />
        <Route path="/control-plane/showcase" component={ShowcaseControlPlane} />
        <Route path="/control-plane/meta-inbox" component={MetaInbox} />
        <Route path="/control-plane/content-hub" component={ContentHub} />
        <Route path="/control-plane/owner-login" component={OwnerLogin} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
          <TooltipProvider>
          <Toaster theme="dark" />
          <AppRoutes />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
