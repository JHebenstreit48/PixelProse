import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/ToolsAndTesting/Tools/VisualStudio/basics';
import Advanced from '@/routes/individual/modularized/ToolsAndTesting/Tools/VisualStudio/advanced';

const VisualStudio: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default VisualStudio;
