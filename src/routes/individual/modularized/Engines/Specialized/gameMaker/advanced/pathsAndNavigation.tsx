import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PathsAndMotion = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/pathsAndNavigation/pathsAndMotion'));
const PathfindingPatterns = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/pathsAndNavigation/pathfindingPatterns'));

const PathsAndNavigation: RouteObject[] = [
  {
    path: '/gamemaker/advanced/paths-and-navigation/paths-and-motion',
    element: <PathsAndMotion />,
  },
  {
    path: '/gamemaker/advanced/paths-and-navigation/pathfinding-patterns',
    element: <PathfindingPatterns />,
  },
];

export default PathsAndNavigation;
