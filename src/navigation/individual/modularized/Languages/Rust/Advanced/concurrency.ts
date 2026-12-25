import type { Subpage } from '@/types/navigation';

const Concurrency: Subpage = {
  name: 'Concurrency',
  subpages: [
    {
      name: 'Atomics & Lock-Free',
      path: '/rust/advanced/concurrency/atomics-and-lock-free',
    },
    {
      name: 'Async Runtimes',
      path: '/rust/advanced/concurrency/async-runtimes',
    },
  ],
};

export default Concurrency;
