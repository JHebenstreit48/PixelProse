import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/fundamentals/introduction'));
const D3D11VsD3D12 = lazy(() => import('@/pages/mainTabs/Graphics/direct3d/basics/fundamentals/d3d11VsD3D12'));

const Fundamentals: RouteObject[] = [
  {
    path: '/direct3d/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/direct3d/basics/fundamentals/d3d11-vs-d3d12',
    element: <D3D11VsD3D12 />,
  },
];

export default Fundamentals;
