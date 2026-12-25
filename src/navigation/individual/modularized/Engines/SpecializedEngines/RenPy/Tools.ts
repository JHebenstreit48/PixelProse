import type { Subpage } from '@/types/navigation';

import LauncherAndUtilities from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Tools/launcherAndUtilities';
import BuildAndExport from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Tools/buildAndExport';
import WebExport from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Tools/webExport';
import LocalizationTools from '@/navigation/individual/modularized/Engines/SpecializedEngines/RenPy/Tools/localizationTools';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    LauncherAndUtilities,
    BuildAndExport,
    WebExport,
    LocalizationTools,
  ],
};

export default Tools;
