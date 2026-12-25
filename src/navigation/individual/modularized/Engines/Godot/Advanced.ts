import type { Subpage } from '@/types/navigation';

import Rendering from '@/navigation/individual/modularized/Engines/Godot/Advanced/rendering';
import Physics from '@/navigation/individual/modularized/Engines/Godot/Advanced/physics';
import AIAndNavigation from '@/navigation/individual/modularized/Engines/Godot/Advanced/aiAndNavigation';
import Networking from '@/navigation/individual/modularized/Engines/Godot/Advanced/networking';
import Audio from '@/navigation/individual/modularized/Engines/Godot/Advanced/audio';
import UI from '@/navigation/individual/modularized/Engines/Godot/Advanced/ui';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Rendering,
    Physics,
    AIAndNavigation,
    Networking,
    Audio,
    UI,
  ],
};

export default Advanced;
