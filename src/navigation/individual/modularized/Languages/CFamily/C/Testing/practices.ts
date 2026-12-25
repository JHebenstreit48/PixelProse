import type { Subpage } from '@/types/navigation';

const Practices: Subpage = {
  name: 'Test Practices',
  subpages: [
    {
      name: 'Unit Testing in C',
      path: '/languages/c-family/c/testing/practices/unit-testing',
    },
    {
      name: 'Integration Testing for Real-Time Systems',
      path: '/languages/c-family/c/testing/practices/integration-testing',
    },
  ],
};

export default Practices;
