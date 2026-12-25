import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Optimization = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/advanced/performance/optimization'));
const TradeOffs = lazy(() => import('@/pages/mainTabs/Graphics/globalIllumination/advanced/performance/tradeOffs'));

const Performance: RouteObject[] = [
  {
    path: '/gi/advanced/performance/optimization',
    element: <Optimization />,
  },
  {
    path: '/gi/advanced/performance/trade-offs',
    element: <TradeOffs />,
  },
];

export default Performance;
