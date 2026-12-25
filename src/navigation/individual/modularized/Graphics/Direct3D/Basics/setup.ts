import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Dev Environment',
      path: '/direct3d/basics/setup/dev-environment',
    },
    {
      name: 'Hello Triangle',
      path: '/direct3d/basics/setup/hello-triangle',
    },
  ],
};

export default Setup;
