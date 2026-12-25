import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CreatingAndRunningAProject = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/basics/fundamentals/creatingAndRunningAProject'));
const SolutionExplorer = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/basics/fundamentals/solutionExplorer'));

const Fundamentals: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/visual-studio/basics/fundamentals/creating-and-running-a-project',
    element: <CreatingAndRunningAProject />,
  },
  {
    path: '/tools-and-testing/tools/visual-studio/basics/fundamentals/solution-explorer',
    element: <SolutionExplorer />,
  },
];

export default Fundamentals;
