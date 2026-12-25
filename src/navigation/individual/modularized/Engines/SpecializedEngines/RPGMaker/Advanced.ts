import type { Subpage } from '@/types/navigation';

import PluginsDev from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Advanced/pluginsDev';
import Scripting from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Advanced/scripting';
import AnimationsAndFX from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Advanced/animationsAndFX';
import DataAndSaves from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Advanced/dataAndSaves';
import Performance from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PluginsDev,
    Scripting,
    AnimationsAndFX,
    DataAndSaves,
    Performance,
  ],
};

export default Advanced;
