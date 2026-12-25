import { RouteObject } from 'react-router-dom';

import WorkflowAndShortcuts from '@/routes/individual/modularized/ToolsAndTesting/Tools/VisualStudio/advanced/workflowAndShortcuts';
import DebuggingTools from '@/routes/individual/modularized/ToolsAndTesting/Tools/VisualStudio/advanced/debuggingTools';

const Advanced: RouteObject[] = [
  ...WorkflowAndShortcuts,
  ...DebuggingTools,
];

export default Advanced;
