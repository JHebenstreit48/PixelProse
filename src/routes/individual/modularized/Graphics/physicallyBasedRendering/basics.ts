import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/basics/fundamentals';
import Textures from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/basics/textures';
import LightingModels from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/basics/lightingModels';
import Workflows from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/basics/workflows';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Textures,
  ...LightingModels,
  ...Workflows,
];

export default Basics;
