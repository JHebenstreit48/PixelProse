import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Box2DSetup = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/physics/box2dSetup'));
const JointsAndForces = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/physics/jointsAndForces'));

const Physics: RouteObject[] = [
  {
    path: '/gamemaker/advanced/physics/box2d-setup',
    element: <Box2DSetup />,
  },
  {
    path: '/gamemaker/advanced/physics/joints-and-forces',
    element: <JointsAndForces />,
  },
];

export default Physics;
