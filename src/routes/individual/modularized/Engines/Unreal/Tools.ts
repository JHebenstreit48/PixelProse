import { RouteObject } from 'react-router-dom';

import MarketplaceAndPlugins from '@/routes/individual/modularized/Engines/Unreal/Tools/MarketplaceAndPlugins';
import BuildAndPackage from '@/routes/individual/modularized/Engines/Unreal/Tools/BuildAndPackage';
import ProfilingAndAnalysis from '@/routes/individual/modularized/Engines/Unreal/Tools/ProfilingAndAnalysis';
import AssetPipeline from '@/routes/individual/modularized/Engines/Unreal/Tools/AssetPipeline';
import EditorUtilities from '@/routes/individual/modularized/Engines/Unreal/Tools/EditorUtilities';
import SourceControl from '@/routes/individual/modularized/Engines/Unreal/Tools/SourceControl';

const Tools: RouteObject[] = [
  ...MarketplaceAndPlugins,
  ...BuildAndPackage,
  ...ProfilingAndAnalysis,
  ...AssetPipeline,
  ...EditorUtilities,
  ...SourceControl,
];

export default Tools;
