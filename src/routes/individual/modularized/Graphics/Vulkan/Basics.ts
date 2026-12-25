import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Graphics/Vulkan/Basics/Fundamentals';
import CoreObjects from '@/routes/individual/modularized/Graphics/Vulkan/Basics/CoreObjects';
import MemoryAndSync from '@/routes/individual/modularized/Graphics/Vulkan/Basics/MemoryAndSync';
import Techniques from '@/routes/individual/modularized/Graphics/Vulkan/Basics/Techniques';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreObjects,
  ...MemoryAndSync,
  ...Techniques,
];

export default Basics;
