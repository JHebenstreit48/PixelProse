import type { Subpage } from '@/types/navigation';

const Encounters: Subpage = {
  name: 'Encounters',
  subpages: [
    {
      name: 'Enemies & Traps',
      path: '/design/levels/basics/encounters/enemies-and-traps',
    },
    {
      name: 'Checkpoints & Saves',
      path: '/design/levels/basics/encounters/checkpoints-and-saves',
    },
  ],
};

export default Encounters;
