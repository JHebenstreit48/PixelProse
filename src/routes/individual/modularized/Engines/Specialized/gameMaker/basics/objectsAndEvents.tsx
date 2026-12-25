import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CreateStepDraw = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/objectsAndEvents/createStepDraw'));
const AlarmsAndState = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/objectsAndEvents/alarmsAndState'));

const ObjectsAndEvents: RouteObject[] = [
  {
    path: '/gamemaker/basics/objects-and-events/create-step-draw',
    element: <CreateStepDraw />,
  },
  {
    path: '/gamemaker/basics/objects-and-events/alarms-and-state',
    element: <AlarmsAndState />,
  },
];

export default ObjectsAndEvents;
