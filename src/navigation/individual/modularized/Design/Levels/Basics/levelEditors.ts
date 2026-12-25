import type { Subpage } from '@/types/navigation';

const LevelEditors: Subpage = {
  name: 'Level Editors',
  subpages: [
    {
      name: 'Tiled',
      path: '/design/levels/basics/level-editors/tiled',
    },
    {
      name: 'LDtk',
      path: '/design/levels/basics/level-editors/ldtk',
    },
  ],
};

export default LevelEditors;
