import type { Subpage } from '@/types/navigation';

const ConcurrencyBasics: Subpage = {
  name: 'Concurrency (Basics)',
  subpages: [
    {
      name: 'Threads & Channels',
      path: '/rust/basics/concurrency-basics/threads-and-channels',
    },
    {
      name: 'Async (Intro)',
      path: '/rust/basics/concurrency-basics/async-intro',
    },
  ],
};

export default ConcurrencyBasics;
