import type { Subpage } from '@/types/navigation';

const CommandsAndSync: Subpage = {
  name: 'Commands & Sync',
  subpages: [
    {
      name: 'Command Lists',
      path: '/direct3d/basics/commands-and-sync/command-lists',
    },
    {
      name: 'Queues & Fences',
      path: '/direct3d/basics/commands-and-sync/queues-and-fences',
    },
  ],
};

export default CommandsAndSync;
