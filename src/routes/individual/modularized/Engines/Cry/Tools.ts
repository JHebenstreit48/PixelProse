import { RouteObject } from 'react-router-dom';

import BuildAndPackage from '@/routes/individual/modularized/Engines/Cry/Tools/BuildAndPackage';
import AssetPipeline from '@/routes/individual/modularized/Engines/Cry/Tools/AssetPipeline';
import MarketplaceAndPlugins from '@/routes/individual/modularized/Engines/Cry/Tools/MarketplaceAndPlugins';
import SourceControl from '@/routes/individual/modularized/Engines/Cry/Tools/SourceControl';
import ProfilingAndAnalysis from '@/routes/individual/modularized/Engines/Cry/Tools/ProfilingAndAnalysis';

const Tools: RouteObject[] = [
  ...BuildAndPackage,
  ...AssetPipeline,
  ...MarketplaceAndPlugins,
  ...SourceControl,
  ...ProfilingAndAnalysis,
];

export default Tools;
