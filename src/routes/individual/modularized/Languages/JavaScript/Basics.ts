import { RouteObject } from 'react-router-dom';

import RuntimeAndTiming from '@/routes/individual/modularized/Languages/JavaScript/Basics/RuntimeAndTiming';
import MathAndNumbers from '@/routes/individual/modularized/Languages/JavaScript/Basics/MathAndNumbers';
import StructuresAndPatterns from '@/routes/individual/modularized/Languages/JavaScript/Basics/StructuresAndPatterns';
import PerformanceBasics from '@/routes/individual/modularized/Languages/JavaScript/Basics/PerformanceBasics';

const Basics: RouteObject[] = [
  ...RuntimeAndTiming,
  ...MathAndNumbers,
  ...StructuresAndPatterns,
  ...PerformanceBasics,
];

export default Basics;
