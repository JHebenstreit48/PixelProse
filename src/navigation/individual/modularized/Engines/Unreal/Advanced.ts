import type { Subpage } from '@/types/navigation';

import Rendering from '@/navigation/individual/modularized/Engines/Unreal/Advanced/rendering';
import MaterialsAndShaders from '@/navigation/individual/modularized/Engines/Unreal/Advanced/materialsAndShaders';
import Physics from '@/navigation/individual/modularized/Engines/Unreal/Advanced/physics';
import AI from '@/navigation/individual/modularized/Engines/Unreal/Advanced/ai';
import Navigation from '@/navigation/individual/modularized/Engines/Unreal/Advanced/navigation';
import Networking from '@/navigation/individual/modularized/Engines/Unreal/Advanced/networking';
import Audio from '@/navigation/individual/modularized/Engines/Unreal/Advanced/audio';
import WorldAndStreaming from '@/navigation/individual/modularized/Engines/Unreal/Advanced/worldAndStreaming';
import Performance from '@/navigation/individual/modularized/Engines/Unreal/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Rendering,
    MaterialsAndShaders,
    Physics,
    AI,
    Navigation,
    Networking,
    Audio,
    WorldAndStreaming,
    Performance,
  ],
};

export default Advanced;
