import type { Subpage } from '@/types/navigation';

import MarketplaceAndPlugins from '@/navigation/individual/modularized/Engines/Unreal/Tools/marketplaceAndPlugins';
import BuildAndPackage from '@/navigation/individual/modularized/Engines/Unreal/Tools/buildAndPackage';
import ProfilingAndAnalysis from '@/navigation/individual/modularized/Engines/Unreal/Tools/profilingAndAnalysis';
import AssetPipeline from '@/navigation/individual/modularized/Engines/Unreal/Tools/assetPipeline';
import EditorUtilities from '@/navigation/individual/modularized/Engines/Unreal/Tools/editorUtilities';
import SourceControl from '@/navigation/individual/modularized/Engines/Unreal/Tools/sourceControl';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    MarketplaceAndPlugins,
    BuildAndPackage,
    ProfilingAndAnalysis,
    AssetPipeline,
    EditorUtilities,
    SourceControl,
  ],
};

export default Tools;
