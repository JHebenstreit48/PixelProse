import type { Subpage } from '@/types/navigation';

import BuildAndPackage from '@/navigation/individual/modularized/Engines/Cry/Tools/buildAndPackage';
import AssetPipeline from '@/navigation/individual/modularized/Engines/Cry/Tools/assetPipeline';
import MarketplaceAndPlugins from '@/navigation/individual/modularized/Engines/Cry/Tools/marketplaceAndPlugins';
import SourceControl from '@/navigation/individual/modularized/Engines/Cry/Tools/sourceControl';
import ProfilingAndAnalysis from '@/navigation/individual/modularized/Engines/Cry/Tools/profilingAndAnalysis';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    BuildAndPackage,
    AssetPipeline,
    MarketplaceAndPlugins,
    SourceControl,
    ProfilingAndAnalysis,
  ],
};

export default Tools;
