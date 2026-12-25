import type { Subpage } from '@/types/navigation';

import RuntimeAndTiming from '@/navigation/individual/modularized/Languages/JavaScript/Basics/runtimeAndTiming';
import MathAndNumbers from '@/navigation/individual/modularized/Languages/JavaScript/Basics/mathAndNumbers';
import StructuresAndPatterns from '@/navigation/individual/modularized/Languages/JavaScript/Basics/structuresAndPatterns';
import PerformanceBasics from '@/navigation/individual/modularized/Languages/JavaScript/Basics/performanceBasics';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    RuntimeAndTiming,
    MathAndNumbers,
    StructuresAndPatterns,
    PerformanceBasics,
  ],
};

export default Basics;
