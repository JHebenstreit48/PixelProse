import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StartupProjects = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/advanced/workflowAndShortcuts/startupProjects'));
const CommentingShortcuts = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/advanced/workflowAndShortcuts/commentingShortcuts'));

const WorkflowAndShortcuts: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/visual-studio/advanced/workflow-and-shortcuts/startup-projects',
    element: <StartupProjects />,
  },
  {
    path: '/tools-and-testing/tools/visual-studio/advanced/workflow-and-shortcuts/commenting-shortcuts',
    element: <CommentingShortcuts />,
  },
];

export default WorkflowAndShortcuts;
