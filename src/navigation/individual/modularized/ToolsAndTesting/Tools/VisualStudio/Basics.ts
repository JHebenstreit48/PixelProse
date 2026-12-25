import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VisualStudio/Basics/fundamentals';
import EditorFeatures from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VisualStudio/Basics/editorFeatures';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    EditorFeatures,
  ],
};

export default Basics;
