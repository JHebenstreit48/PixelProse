import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DepthAndStencil = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/framebuffers/depthAndStencil'));
const RenderTargets = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/framebuffers/renderTargets'));

const Framebuffers: RouteObject[] = [
  {
    path: '/rendering/basics/framebuffers/depth-and-stencil',
    element: <DepthAndStencil />,
  },
  {
    path: '/rendering/basics/framebuffers/render-targets',
    element: <RenderTargets />,
  },
];

export default Framebuffers;
