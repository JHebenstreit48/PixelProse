import { RouteObject } from 'react-router-dom';

import ECS from '@/routes/individual/modularized/Languages/TypeScript/Basics/Types/ECS';
import Math from '@/routes/individual/modularized/Languages/TypeScript/Basics/Types/Math';
import Performance from '@/routes/individual/modularized/Languages/TypeScript/Basics/Types/Performance';

const Types: RouteObject[] = [
  ...ECS,
  ...Math,
  ...Performance,
];

export default Types;
