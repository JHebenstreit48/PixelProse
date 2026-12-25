import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Overview = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/foundations/overview'));
const PipelineIntegration = lazy(() => import('@/pages/mainTabs/Graphics/postProcessing/basics/foundations/pipelineIntegration'));

const Foundations: RouteObject[] = [
  {
    path: '/post-processing/basics/foundations/overview',
    element: <Overview />,
  },
  {
    path: '/post-processing/basics/foundations/pipeline-integration',
    element: <PipelineIntegration />,
  },
];

export default Foundations;
