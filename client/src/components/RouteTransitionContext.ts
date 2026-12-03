import { createContext, useContext } from "react";

export type RouteTransitionState = {
  displayLocation: string;
  isPending: boolean;
};

export const RouteTransitionContext = createContext<RouteTransitionState>({
  displayLocation: "",
  isPending: false,
});

export function useRouteTransitionState() {
  return useContext(RouteTransitionContext);
}
