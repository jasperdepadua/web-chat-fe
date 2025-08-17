export const ROUTES = {
  LOGIN: "/login",
  LANDING: "/",
  NOT_FOUND: "*",
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RoutePath = typeof ROUTES[RouteKey];