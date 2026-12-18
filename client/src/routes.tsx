import { useParams } from "react-router";

import {
  ProjectEditor,
  PublicViewer,
  Viewer
} from "@thenoughtyfox/noughty-tours-web-sdk/react";

export const ProjectEditorRoute = () => {
  const { projectId = "", floorId } = useParams();

  return <ProjectEditor projectId={projectId} planFloorId={floorId} />;
};

export const ViewerRoute = () => {
  const { projectId = "" } = useParams();

  return <Viewer projectId={projectId} />;
};

export const PublicViewerRoute = () => {
  const { slug = "" } = useParams();

  return <PublicViewer slug={slug} />;
};
