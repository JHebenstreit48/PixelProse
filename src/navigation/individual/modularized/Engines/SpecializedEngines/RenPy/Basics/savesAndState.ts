import type { Subpage } from '@/types/navigation';

const SavesAndState: Subpage = {
  name: 'Saves & State',
  subpages: [
    {
      name: 'Save/Load',
      path: '/renpy/basics/saves-and-state/save-and-load',
    },
    {
      name: 'Persistent Data',
      path: '/renpy/basics/saves-and-state/persistent-data',
    },
  ],
};

export default SavesAndState;
