import { RouteObject } from 'react-router-dom';

import ScreenLanguage from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced/screenLanguage';
import AtlAndAnimation from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced/atlAndAnimation';
import GuiCustomization from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced/guiCustomization';
import PythonIntegration from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced/pythonIntegration';
import MediaAndEffects from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced/mediaAndEffects';
import LocalizationAndAccess from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced/localizationAndAccess';
import Performance from '@/routes/individual/modularized/Engines/Specialized/renPy/advanced/performance';

const Advanced: RouteObject[] = [
  ...ScreenLanguage,
  ...AtlAndAnimation,
  ...GuiCustomization,
  ...PythonIntegration,
  ...MediaAndEffects,
  ...LocalizationAndAccess,
  ...Performance,
];

export default Advanced;
