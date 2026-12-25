import type { Subpage } from '@/types/navigation';

import DOMAndWorkers from '@/navigation/individual/modularized/Languages/TypeScript/Basics/interop/domAndWorkers';
import GraphicsAndAudio from '@/navigation/individual/modularized/Languages/TypeScript/Basics/interop/graphicsAndAudio';

const Interop: Subpage = {
  name: 'Interop',
  subpages: [
    DOMAndWorkers,
    GraphicsAndAudio,
  ],
};

export default Interop;
