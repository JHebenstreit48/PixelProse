import { RouteObject } from 'react-router-dom';

import PluginsDev from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/advanced/pluginsDev';
import Scripting from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/advanced/scripting';
import AnimationsAndFX from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/advanced/animationsAndFX';
import DataAndSaves from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/advanced/dataAndSaves';
import Performance from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/advanced/performance';

const Advanced: RouteObject[] = [
  ...PluginsDev,
  ...Scripting,
  ...AnimationsAndFX,
  ...DataAndSaves,
  ...Performance,
];

export default Advanced;
