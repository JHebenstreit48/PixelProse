import type { Subpage } from '@/types/navigation';

const BakedGI: Subpage = {
  name: 'Baked GI',
  subpages: [
    {
      name: 'Static Lightmaps',
      path: '/gi/basics/baked-gi/static-lightmaps',
    },
    {
      name: 'Light Probes',
      path: '/gi/basics/baked-gi/light-probes',
    },
  ],
};

export default BakedGI;
