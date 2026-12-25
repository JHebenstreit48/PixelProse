import type { Subpage } from '@/types/navigation';

import Foundations from '@/navigation/individual/modularized/Graphics/PostProcessing/Basics/foundations';
import CoreEffects from '@/navigation/individual/modularized/Graphics/PostProcessing/Basics/coreEffects';
import MotionAndBlur from '@/navigation/individual/modularized/Graphics/PostProcessing/Basics/motionAndBlur';
import VignetteAndAberration from '@/navigation/individual/modularized/Graphics/PostProcessing/Basics/vignetteAndAberration';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Foundations,
    CoreEffects,
    MotionAndBlur,
    VignetteAndAberration,
  ],
};

export default Basics;
