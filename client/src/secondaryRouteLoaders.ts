export const secondaryRouteLoaders = {
  privacy: () => import("@/pages/Privacy"),
  showcaseControlPlane: () => import("@/pages/ShowcaseControlPlane"),
  contract: () => import("@/pages/Contract"),
  stressTest: () => import("@/pages/StressTest"),
  clientPortal: () => import("@/pages/ClientPortal"),
  metaInbox: () => import("@/pages/MetaInbox"),
  contentHub: () => import("@/pages/ContentHub"),
};
