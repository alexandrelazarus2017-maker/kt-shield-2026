import { NOT_ADMIN_ERR_MSG, UNAUTHED_ERR_MSG } from '@shared/const';
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { TrpcContext } from "./context";
import type { User } from "../../drizzle/schema";
import { ENV } from "./env";

const t = initTRPC.context<TrpcContext>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

const requireUser = t.middleware(async opts => {
  const { ctx, next } = opts;

  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const protectedProcedure = t.procedure.use(requireUser);

export const adminProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;

    if (!ctx.user || ctx.user.role !== 'admin') {
      throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  }),
);

/** Restricts owner-console actions to the pre-provisioned project owner. */
export const ownerProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;
    const isManusOwner = ctx.user?.openId === ENV.ownerOpenId;
    const isPrivateOwner = ctx.privateOwnerOpenId === ENV.ownerOpenId;
    if (!isManusOwner && !isPrivateOwner) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Esta ação é exclusiva do proprietário do projeto." });
    }
    const ownerUser = ctx.user ?? ({ openId: ENV.ownerOpenId, role: "admin" } as User);
    return next({ ctx: { ...ctx, user: ownerUser } });
  }),
);
