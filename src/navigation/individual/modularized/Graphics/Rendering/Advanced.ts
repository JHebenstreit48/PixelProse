import type { Subpage } from '@/types/navigation';

import CullingAndSorting from '@/navigation/individual/modularized/Graphics/Rendering/Advanced/cullingAndSorting';
import TiledAndClustered from '@/navigation/individual/modularized/Graphics/Rendering/Advanced/tiledAndClustered';
import MemoryAndStreaming from '@/navigation/individual/modularized/Graphics/Rendering/Advanced/memoryAndStreaming';
import HDRAndToneMap from '@/navigation/individual/modularized/Graphics/Rendering/Advanced/hdrAndToneMap';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    CullingAndSorting,
    TiledAndClustered,
    MemoryAndStreaming,
    HDRAndToneMap,
  ],
};

export default Advanced;
