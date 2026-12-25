import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IOVsNIO = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/IOBasics/IOVsNIO'));
const FilesAndPaths = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/IOBasics/FilesAndPaths'));

const IOBasics: RouteObject[] = [
  {
    path: '/languages/java/basics/io/io-vs-nio',
    element: <IOVsNIO />,
  },
  {
    path: '/languages/java/basics/io/files-and-paths',
    element: <FilesAndPaths />,
  },
];

export default IOBasics;
