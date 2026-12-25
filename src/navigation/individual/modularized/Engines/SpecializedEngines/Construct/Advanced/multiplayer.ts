import type { Subpage } from '@/types/navigation';

const Multiplayer: Subpage = {
  name: 'Multiplayer',
  subpages: [
    {
      name: 'Multiplayer Basics',
      path: '/construct/advanced/multiplayer/multiplayer-basics',
    },
    {
      name: 'Sync & Lag Comp',
      path: '/construct/advanced/multiplayer/sync-and-lag-comp',
    },
  ],
};

export default Multiplayer;
