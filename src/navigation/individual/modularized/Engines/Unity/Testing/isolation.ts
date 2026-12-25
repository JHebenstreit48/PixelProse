import type { Subpage } from '@/types/navigation';

const Isolation: Subpage = {
  name: 'Isolation',
  subpages: [
    {
      name: 'Fakes & Substitutes',
      path: '/unity/testing/isolation/fakes-and-substitutes',
    },
    {
      name: 'Time & Randomness',
      path: '/unity/testing/isolation/time-and-randomness',
    },
  ],
};

export default Isolation;
