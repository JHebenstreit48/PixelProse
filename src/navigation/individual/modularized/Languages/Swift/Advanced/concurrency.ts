import type { Subpage } from '@/types/navigation';

const Concurrency: Subpage = {
  name: 'Concurrency',
  subpages: [
    {
      name: 'Task Groups & Cancel',
      path: '/swift/advanced/concurrency/task-groups-and-cancel',
    },
    {
      name: 'Async Sequences',
      path: '/swift/advanced/concurrency/async-sequences',
    },
  ],
};

export default Concurrency;
