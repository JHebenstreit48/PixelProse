import type { Subpage } from '@/types/navigation';

const Addressables: Subpage = {
  name: 'Addressables',
  subpages: [
    {
      name: 'Setup & Groups',
      path: '/unity/tools/addressables/setup-and-groups',
    },
    {
      name: 'Build & Load',
      path: '/unity/tools/addressables/build-and-load',
    },
  ],
};

export default Addressables;
