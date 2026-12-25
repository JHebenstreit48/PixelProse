import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VBOAndVAO = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/buffersAndObjects/vboAndVAO'));
const FBOAndPostProcess = lazy(() => import('@/pages/mainTabs/Graphics/OpenGL/basics/buffersAndObjects/fboAndPostProcess'));

const BuffersAndObjects: RouteObject[] = [
  {
    path: '/opengl/basics/buffers-and-objects/vbo-and-vao',
    element: <VBOAndVAO />,
  },
  {
    path: '/opengl/basics/buffers-and-objects/fbo-and-post-process',
    element: <FBOAndPostProcess />,
  },
];

export default BuffersAndObjects;
