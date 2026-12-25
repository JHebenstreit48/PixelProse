import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HeapsAndLayouts = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/memoryAndStreaming/heapsAndLayouts'));
const AssetStreaming = lazy(() => import('@/pages/mainTabs/Graphics/rendering/advanced/memoryAndStreaming/assetStreaming'));

const MemoryAndStreaming: RouteObject[] = [
  {
    path: '/rendering/advanced/memory-and-streaming/heaps-and-layouts',
    element: <HeapsAndLayouts />,
  },
  {
    path: '/rendering/advanced/memory-and-streaming/asset-streaming',
    element: <AssetStreaming />,
  },
];

export default MemoryAndStreaming;
