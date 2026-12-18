import { generatePath, useBlocker, useNavigate } from "react-router";

import type {
  NRTBlocker,
  NRTDestination,
  NRTNavigation
} from "@thenoughtyfox/noughty-tours-web-sdk/react";

const toPath = (destination: NRTDestination): string => {
  switch (destination.to) {
    case "dashboard":
      return "/tours";
    case "project":
      return generatePath("/tours/:projectId/edit", destination);
    case "plan":
      return generatePath("/tours/:projectId/plan/:floorId", destination);
    case "tour":
      return generatePath("/tours/:projectId", destination);
    case "public":
      return generatePath("/t/:slug", destination);
  }
};

const useRouterBlocker = (when: boolean): NRTBlocker => {
  const blocker = useBlocker(when);

  return {
    blocked: blocker.state === "blocked",
    proceed: () => blocker.proceed?.(),
    reset: () => blocker.reset?.()
  };
};

export const useNRTNavigation = (): NRTNavigation => {
  const navigate = useNavigate();

  return {
    href: toPath,
    navigate: destination => navigate(toPath(destination)),
    useBlocker: useRouterBlocker
  };
};
