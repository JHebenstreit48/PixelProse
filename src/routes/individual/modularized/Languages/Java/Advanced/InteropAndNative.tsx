import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const JNIBasics = lazy(() => import('@/pages/mainTabs/Languages/Java/Advanced/InteropAndNative/JNIBasics'));
const ProjectPanama = lazy(() => import('@/pages/mainTabs/Languages/Java/Advanced/InteropAndNative/ProjectPanama'));

const InteropAndNative: RouteObject[] = [
  {
    path: '/languages/java/advanced/interop-and-native/jni-basics',
    element: <JNIBasics />,
  },
  {
    path: '/languages/java/advanced/interop-and-native/project-panama-ffi',
    element: <ProjectPanama />,
  },
];

export default InteropAndNative;
