import type { Subpage } from '@/types/navigation';

const Coroutines: Subpage = {
  name: 'Coroutines',
  subpages: [
    {
      name: 'Structured Concurrency',
      path: '/kotlin/advanced/coroutines/structured-concurrency',
    },
    {
      name: 'Channels & Select',
      path: '/kotlin/advanced/coroutines/channels-and-select',
    },
  ],
};

export default Coroutines;
