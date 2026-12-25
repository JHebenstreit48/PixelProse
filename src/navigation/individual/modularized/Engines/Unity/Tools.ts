import type { Subpage } from '@/types/navigation';

import PackageManager from '@/navigation/individual/modularized/Engines/Unity/Tools/packageManager';
import ProfilerAndAnalysis from '@/navigation/individual/modularized/Engines/Unity/Tools/profilerAndAnalysis';
import Addressables from '@/navigation/individual/modularized/Engines/Unity/Tools/addressables';
import AssetPipeline from '@/navigation/individual/modularized/Engines/Unity/Tools/assetPipeline';
import EditorExtensibility from '@/navigation/individual/modularized/Engines/Unity/Tools/editorExtensibility';
import BuildAndDeploy from '@/navigation/individual/modularized/Engines/Unity/Tools/buildAndDeploy';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    PackageManager,
    ProfilerAndAnalysis,
    Addressables,
    AssetPipeline,
    EditorExtensibility,
    BuildAndDeploy,
  ],
};

export default Tools;
