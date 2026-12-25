import type { Subpage } from '@/types/navigation';

const Techniques: Subpage = {
  name: 'Techniques',
  subpages: [
    {
      name: 'Lightmaps',
      path: '/gi/advanced/techniques/lightmaps',
    },
    {
      name: 'Voxel GI',
      path: '/gi/advanced/techniques/voxel-gi',
    },
    {
      name: 'Screen Space GI',
      path: '/gi/advanced/techniques/screen-space-gi',
    },
  ],
};

export default Techniques;
