import { RouteObject } from 'react-router-dom';

import PackageManager from '@/routes/individual/modularized/Engines/Unity/Tools/PackageManager';
import ProfilerAndAnalysis from '@/routes/individual/modularized/Engines/Unity/Tools/ProfilerAndAnalysis';
import Addressables from '@/routes/individual/modularized/Engines/Unity/Tools/Addressables';
import AssetPipeline from '@/routes/individual/modularized/Engines/Unity/Tools/AssetPipeline';
import EditorExtensibility from '@/routes/individual/modularized/Engines/Unity/Tools/EditorExtensibility';
import BuildAndDeploy from '@/routes/individual/modularized/Engines/Unity/Tools/BuildAndDeploy';

const Tools: RouteObject[] = [
  ...PackageManager,
  ...ProfilerAndAnalysis,
  ...Addressables,
  ...AssetPipeline,
  ...EditorExtensibility,
  ...BuildAndDeploy,
];

export default Tools;
