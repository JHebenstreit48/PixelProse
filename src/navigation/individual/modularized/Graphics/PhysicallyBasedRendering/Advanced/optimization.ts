import type { Subpage } from '@/types/navigation';

const Optimization: Subpage = {
  name: 'Optimization',
  subpages: [
    {
      name: 'Texture Compression',
      path: '/pbr/advanced/optimization/texture-compression',
    },
    {
      name: 'LOD & Mips',
      path: '/pbr/advanced/optimization/lod-and-mips',
    },
  ],
};

export default Optimization;
