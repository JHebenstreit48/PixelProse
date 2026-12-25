import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TranslationsWorkflow = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/localizationAndAccess/translationsWorkflow'));
const AccessibilityAndFonts = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/advanced/localizationAndAccess/accessibilityAndFonts'));

const LocalizationAndAccess: RouteObject[] = [
  {
    path: '/renpy/advanced/localization-and-access/translations-workflow',
    element: <TranslationsWorkflow />,
  },
  {
    path: '/renpy/advanced/localization-and-access/accessibility-and-fonts',
    element: <AccessibilityAndFonts />,
  },
];

export default LocalizationAndAccess;
