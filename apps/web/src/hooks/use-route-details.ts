import { useMatches } from "react-router"
import type { RouteHandle } from "@/routes";

export function useRouteDetails() {
  const matches = useMatches();
  const currentRoute = matches[matches.length - 1];
  return currentRoute?.handle as RouteHandle | undefined;
}