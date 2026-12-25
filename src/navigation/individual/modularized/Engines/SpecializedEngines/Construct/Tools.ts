import type { Subpage } from '@/types/navigation';

import EditorAndWorkflow from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Tools/editorAndWorkflow';
import PreviewAndDebug from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Tools/previewAndDebug';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    EditorAndWorkflow,
    PreviewAndDebug,
  ],
};

export default Tools;
