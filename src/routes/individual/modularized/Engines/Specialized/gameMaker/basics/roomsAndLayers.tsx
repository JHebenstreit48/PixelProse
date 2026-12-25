import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LayoutsAndLayers = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/roomsAndLayers/layoutsAndLayers'));
const InstancesAndDepth = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/roomsAndLayers/instancesAndDepth'));

const RoomsAndLayers: RouteObject[] = [
  {
    path: '/gamemaker/basics/rooms-and-layers/layouts-and-layers',
    element: <LayoutsAndLayers />,
  },
  {
    path: '/gamemaker/basics/rooms-and-layers/instances-and-depth',
    element: <InstancesAndDepth />,
  },
];

export default RoomsAndLayers;
