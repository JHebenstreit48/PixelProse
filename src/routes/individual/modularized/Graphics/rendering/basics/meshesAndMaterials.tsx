import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VertexFormats = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/meshesAndMaterials/vertexFormats'));
const MaterialParameters = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/meshesAndMaterials/materialParameters'));

const MeshesAndMaterials: RouteObject[] = [
  {
    path: '/rendering/basics/meshes-and-materials/vertex-formats',
    element: <VertexFormats />,
  },
  {
    path: '/rendering/basics/meshes-and-materials/material-parameters',
    element: <MaterialParameters />,
  },
];

export default MeshesAndMaterials;
