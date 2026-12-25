import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const WidgetsAndLayout = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/screenLanguage/widgetsAndLayout'));
const ActionsAndDynamicScreens = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/screenLanguage/actionsAndDynamicScreens'));

const ScreenLanguage: RouteObject[] = [
  {
    path: '/renpy/advanced/screen-language/widgets-and-layout',
    element: <WidgetsAndLayout />,
  },
  {
    path: '/renpy/advanced/screen-language/actions-and-dynamic-screens',
    element: <ActionsAndDynamicScreens />,
  },
];

export default ScreenLanguage;
