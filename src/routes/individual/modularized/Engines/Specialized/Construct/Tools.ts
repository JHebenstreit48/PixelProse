import { RouteObject } from 'react-router-dom';

import EditorAndWorkflow from '@/routes/individual/modularized/Engines/Specialized/Construct/Tools/EditorAndWorkflow';
import PreviewAndDebug from '@/routes/individual/modularized/Engines/Specialized/Construct/Tools/PreviewAndDebug';

const Tools: RouteObject[] = [
  ...EditorAndWorkflow,
  ...PreviewAndDebug,
];

export default Tools;
