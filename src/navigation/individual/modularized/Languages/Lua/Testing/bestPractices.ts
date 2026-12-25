import type { Subpage } from '@/types/navigation';

const BestPractices: Subpage = {
  name: 'Best Practices',
  subpages: [
    {
      name: 'Debugging',
      path: '/lua/testing/best-practices/debugging',
    },
    {
      name: 'Error Handling',
      path: '/lua/testing/best-practices/error-handling',
    },
  ],
};

export default BestPractices;
