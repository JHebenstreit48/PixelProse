import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ThemeAndOptions = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/guiCustomization/themeAndOptions'));
const StylesAndSkinning = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/guiCustomization/stylesAndSkinning'));

const GuiCustomization: RouteObject[] = [
  {
    path: '/renpy/advanced/gui-customization/theme-and-options',
    element: <ThemeAndOptions />,
  },
  {
    path: '/renpy/advanced/gui-customization/styles-and-skinning',
    element: <StylesAndSkinning />,
  },
];

export default GuiCustomization;
