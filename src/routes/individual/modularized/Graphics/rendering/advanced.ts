import { RouteObject } from 'react-router-dom';

import CullingAndSorting from '@/routes/individual/modularized/Graphics/rendering/advanced/cullingAndSorting';
import TiledAndClustered from '@/routes/individual/modularized/Graphics/rendering/advanced/tiledAndClustered';
import MemoryAndStreaming from '@/routes/individual/modularized/Graphics/rendering/advanced/memoryAndStreaming';
import HdrAndToneMap from '@/routes/individual/modularized/Graphics/rendering/advanced/hdrAndToneMap';

const Advanced: RouteObject[] = [
  ...CullingAndSorting,
  ...TiledAndClustered,
  ...MemoryAndStreaming,
  ...HdrAndToneMap,
];

export default Advanced;
