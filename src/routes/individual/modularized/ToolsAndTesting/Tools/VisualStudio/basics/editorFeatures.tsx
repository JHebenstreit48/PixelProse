import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IntelliSense = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/basics/editorFeatures/intellisense'));
const ErrorList = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/visualStudio/basics/editorFeatures/errorList'));

const EditorFeatures: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/visual-studio/basics/editor-features/intellisense',
    element: <IntelliSense />,
  },
  {
    path: '/tools-and-testing/tools/visual-studio/basics/editor-features/error-list',
    element: <ErrorList />,
  },
];

export default EditorFeatures;
