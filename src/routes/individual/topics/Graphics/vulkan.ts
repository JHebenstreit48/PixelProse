import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/Vulkan/Basics';
import Advanced from '@/routes/individual/modularized/Graphics/Vulkan/advanced';

const Vulkan: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Vulkan;
