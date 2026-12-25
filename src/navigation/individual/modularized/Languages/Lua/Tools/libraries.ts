import type { Subpage } from '@/types/navigation';

const Libraries: Subpage = {
  name: 'Libraries',
  subpages: [
    {
      name: 'Standard Library',
      path: '/lua/tools/libraries/standard-library',
    },
    {
      name: 'Popular Libraries',
      path: '/lua/tools/libraries/popular-libraries',
    },
  ],
};

export default Libraries;
