import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MetallicWorkflow = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/workflows/metallicWorkflow'));
const SpecularWorkflow = lazy(() => import('@/pages/mainTabs/Graphics/physicallyBasedRendering/basics/workflows/specularWorkflow'));

const Workflows: RouteObject[] = [
  {
    path: '/pbr/basics/workflows/metallic-workflow',
    element: <MetallicWorkflow />,
  },
  {
    path: '/pbr/basics/workflows/specular-workflow',
    element: <SpecularWorkflow />,
  },
];

export default Workflows;
