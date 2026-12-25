import type { Subpage } from '@/types/navigation';

const Concurrency: Subpage = {
  name: 'Concurrency',
  subpages: [
    {
      name: 'Locks & Synchronizers',
      path: '/languages/java/advanced/concurrency/locks-and-synchronizers',
    },
    {
      name: 'Parallel Streams & ForkJoin',
      path: '/languages/java/advanced/concurrency/parallel-streams-and-forkjoin',
    },
  ],
};

export default Concurrency;
