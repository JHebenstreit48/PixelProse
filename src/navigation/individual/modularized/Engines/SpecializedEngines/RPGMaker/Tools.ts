import type { Subpage } from '@/types/navigation';

import PluginManager from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Tools/pluginManager';
import PlaytestAndDebug from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Tools/playtestAndDebug';
import BuildAndExport from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Tools/buildAndExport';
import AssetPipeline from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Tools/assetPipeline';
import MarketplaceAndDLC from '@/navigation/individual/modularized/Engines/SpecializedEngines/RPGMaker/Tools/marketplaceAndDLC';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    PluginManager,
    PlaytestAndDebug,
    BuildAndExport,
    AssetPipeline,
    MarketplaceAndDLC,
  ],
};

export default Tools;
