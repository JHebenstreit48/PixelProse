import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StagesOverview = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/pipeline/stagesOverview'));
const DrawCallsAndBatching = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/pipeline/drawCallsAndBatching'));

const Pipeline: RouteObject[] = [
  {
    path: '/rendering/basics/pipeline/stages-overview',
    element: <StagesOverview />,
  },
  {
    path: '/rendering/basics/pipeline/draw-calls-and-batching',
    element: <DrawCallsAndBatching />,
  },
];

export default Pipeline;
