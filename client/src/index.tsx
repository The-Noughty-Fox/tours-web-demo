import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router";

import { Dashboard } from "@thenoughtyfox/noughty-tours-web-sdk/react";
import "@thenoughtyfox/noughty-tours-web-sdk/style.css";

import Layout from "./layout";
import Login from "./login";
import { ProjectEditorRoute, PublicViewerRoute, ViewerRoute } from "./routes";

// The SDK's navigation uses useBlocker, which needs a data router.
const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  {
    element: <Layout />,
    children: [
      {
        path: "/tours",
        element: <Dashboard headerStart={<>Your Logo Here</>} />
      },
      { path: "/tours/:projectId/edit", element: <ProjectEditorRoute /> },
      {
        path: "/tours/:projectId/plan/:floorId",
        element: <ProjectEditorRoute />
      },
      { path: "/tours/:projectId", element: <ViewerRoute /> },
      { path: "/t/:slug", element: <PublicViewerRoute /> }
    ]
  }
]);

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
