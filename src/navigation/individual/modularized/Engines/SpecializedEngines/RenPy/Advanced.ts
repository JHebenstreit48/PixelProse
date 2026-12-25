import type { Subpage } from '@/types/navigation';

import ScreenLanguage from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Advanced/screenLanguage';
import ATLAndAnimation from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Advanced/atlAndAnimation';
import GUICustomization from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Advanced/guiCustomization';
import PythonIntegration from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Advanced/pythonIntegration';
import MediaAndEffects from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Advanced/mediaAndEffects';
import LocalizationAndAccess from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Advanced/localizationAndAccess';
import Performance from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ScreenLanguage,
    ATLAndAnimation,
    GUICustomization,
    PythonIntegration,
    MediaAndEffects,
    LocalizationAndAccess,
    Performance,
  ],
};

export default Advanced;
