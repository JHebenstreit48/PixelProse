import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PaperPrototypes = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/methods/paperPrototypes'));
const DigitalPrototypes = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/methods/digitalPrototypes'));
const Flowcharts = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/methods/flowcharts'));

const Methods: RouteObject[] = [
  {
    path: '/design/prototyping/basics/methods/paper-prototypes',
    element: <PaperPrototypes />,
  },
  {
    path: '/design/prototyping/basics/methods/digital-prototypes',
    element: <DigitalPrototypes />,
  },
  {
    path: '/design/prototyping/basics/methods/flowcharts',
    element: <Flowcharts />,
  },
];

export default Methods;
