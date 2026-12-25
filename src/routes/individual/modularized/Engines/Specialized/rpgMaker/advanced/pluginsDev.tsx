import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CoreAndOrder = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/pluginsDev/coreAndOrder'));
const WritingPlugins = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/pluginsDev/writingPlugins'));

const PluginsDev: RouteObject[] = [
  {
    path: '/rpg-maker/advanced/plugins-dev/core-and-order',
    element: <CoreAndOrder />,
  },
  {
    path: '/rpg-maker/advanced/plugins-dev/writing-plugins',
    element: <WritingPlugins />,
  },
];

export default PluginsDev;
