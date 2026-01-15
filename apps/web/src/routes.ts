import { createBrowserRouter, type RouteObject } from "react-router";
import MainLayout from "@/layouts/main";

import Home from "@/pages/home";

export type RouteHandle = {
  title: string;
};

type AppRouteObject = RouteObject & {
  handle?: RouteHandle;
  children?: AppRouteObject[];
  Component?: any;
};

export default createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        handle: {
          title: "Community",
        },
      },
    ],
  },
] as AppRouteObject[]);
