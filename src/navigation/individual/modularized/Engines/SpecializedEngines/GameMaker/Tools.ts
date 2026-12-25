import type { Subpage } from '@/types/navigation';

import BuildAndExport from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Tools/buildAndExport';
import PreviewAndDebug from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Tools/previewAndDebug';
import MarketplaceAndExt from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Tools/marketplaceAndExt';
import ProjectUtilities from '@/navigation/individual/modularized/Engines/SpecializedEngines/GameMaker/Tools/projectUtilities';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    BuildAndExport,
    PreviewAndDebug,
    MarketplaceAndExt,
    ProjectUtilities,
  ],
};

export default Tools;
