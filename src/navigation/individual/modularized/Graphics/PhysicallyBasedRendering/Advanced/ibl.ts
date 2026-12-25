import type { Subpage } from '@/types/navigation';

const IBL: Subpage = {
  name: 'IBL',
  subpages: [
    {
      name: 'Diffuse IBL',
      path: '/pbr/advanced/ibl/diffuse-ibl',
    },
    {
      name: 'Specular IBL',
      path: '/pbr/advanced/ibl/specular-ibl',
    },
  ],
};

export default IBL;
