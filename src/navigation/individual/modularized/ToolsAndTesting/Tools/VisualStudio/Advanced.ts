import type { Subpage } from '@/types/navigation';

import WorkflowAndShortcuts from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VisualStudio/Advanced/workflowAndShortcuts';
import DebuggingTools from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VisualStudio/Advanced/debuggingTools';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    WorkflowAndShortcuts,
    DebuggingTools,
  ],
};

export default Advanced;
