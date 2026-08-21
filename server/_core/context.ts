import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { sdk } from "./sdk";
import { getPrivateOwnerOpenId } from "../ownerPrivateAuth";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
  privateOwnerOpenId: string | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;
  let privateOwnerOpenId: string | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    user = null;
  }

  try {
    privateOwnerOpenId = await getPrivateOwnerOpenId(opts.req);
  } catch (error) {
    privateOwnerOpenId = null;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
    privateOwnerOpenId,
  };
}
