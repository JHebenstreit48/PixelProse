import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/ToolsAndTesting/Tools/VisualStudio/basics/fundamentals';
import EditorFeatures from '@/routes/individual/modularized/ToolsAndTesting/Tools/VisualStudio/basics/editorFeatures';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...EditorFeatures,
];

export default Basics;
