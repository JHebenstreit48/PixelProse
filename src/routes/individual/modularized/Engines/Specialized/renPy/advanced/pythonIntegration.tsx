import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PythonBlocksAndStores = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/pythonIntegration/pythonBlocksAndStores'));
const MinigamesAndLoops = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/pythonIntegration/minigamesAndLoops'));

const PythonIntegration: RouteObject[] = [
  {
    path: '/renpy/advanced/python-integration/python-blocks-and-stores',
    element: <PythonBlocksAndStores />,
  },
  {
    path: '/renpy/advanced/python-integration/minigames-and-loops',
    element: <MinigamesAndLoops />,
  },
];

export default PythonIntegration;
