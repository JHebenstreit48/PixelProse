import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LinearVsNonlinear = lazy(() => import('@/pages/mainTabs/Design/narrative/basics/structure/linearVsNonlinear'));
const SceneBeats = lazy(() => import('@/pages/mainTabs/Design/narrative/basics/structure/sceneBeats'));
const StoryMaps = lazy(() => import('@/pages/mainTabs/Design/narrative/basics/structure/storyMaps'));

const Structure: RouteObject[] = [
  {
    path: '/design/narrative/basics/structure/linear-vs-nonlinear',
    element: <LinearVsNonlinear />,
  },
  {
    path: '/design/narrative/basics/structure/scene-beats',
    element: <SceneBeats />,
  },
  {
    path: '/design/narrative/basics/structure/story-maps',
    element: <StoryMaps />,
  },
];

export default Structure;
