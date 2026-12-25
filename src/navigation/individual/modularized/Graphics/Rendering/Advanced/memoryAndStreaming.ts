import type { Subpage } from '@/types/navigation';

const MemoryAndStreaming: Subpage = {
  name: 'Memory & Streaming',
  subpages: [
    {
      name: 'Heaps & Layouts',
      path: '/rendering/advanced/memory-and-streaming/heaps-and-layouts',
    },
    {
      name: 'Asset Streaming',
      path: '/rendering/advanced/memory-and-streaming/asset-streaming',
    },
  ],
};

export default MemoryAndStreaming;
