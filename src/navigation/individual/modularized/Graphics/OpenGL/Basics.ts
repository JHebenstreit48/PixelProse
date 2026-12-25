import type { Subpage } from '@/types/navigation';

import GettingStarted from '@/navigation/individual/modularized/Graphics/OpenGL/Basics/gettingStarted';
import Fundamentals from '@/navigation/individual/modularized/Graphics/OpenGL/Basics/fundamentals';
import BuffersAndObjects from '@/navigation/individual/modularized/Graphics/OpenGL/Basics/buffersAndObjects';
import Techniques from '@/navigation/individual/modularized/Graphics/OpenGL/Basics/techniques';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    GettingStarted,
    Fundamentals,
    BuffersAndObjects,
    Techniques,
  ],
};

export default Basics;
