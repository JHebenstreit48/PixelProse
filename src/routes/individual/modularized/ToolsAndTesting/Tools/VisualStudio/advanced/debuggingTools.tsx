import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BreakpointsAndStepDebugging = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/advanced/debuggingTools/breakpointsAndStepDebugging'));
const WatchAndAutosWindows = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/advanced/debuggingTools/watchAndAutosWindows'));

const DebuggingTools: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/visual-studio/advanced/debugging-tools/breakpoints-and-step-debugging',
    element: <BreakpointsAndStepDebugging />,
  },
  {
    path: '/tools-and-testing/tools/visual-studio/advanced/debugging-tools/watch-and-autos-windows',
    element: <WatchAndAutosWindows />,
  },
];

export default DebuggingTools;
