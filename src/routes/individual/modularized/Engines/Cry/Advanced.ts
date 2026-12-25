import { RouteObject } from 'react-router-dom';

import Rendering from '@/routes/individual/modularized/Engines/Cry/Advanced/Rendering';
import WorldAndEnvironment from '@/routes/individual/modularized/Engines/Cry/Advanced/WorldAndEnvironment';
import Physics from '@/routes/individual/modularized/Engines/Cry/Advanced/Physics';
import AI from '@/routes/individual/modularized/Engines/Cry/Advanced/AI';
import Networking from '@/routes/individual/modularized/Engines/Cry/Advanced/Networking';
import Audio from '@/routes/individual/modularized/Engines/Cry/Advanced/Audio';
import Performance from '@/routes/individual/modularized/Engines/Cry/Advanced/Performance';

const Advanced: RouteObject[] = [
  ...Rendering,
  ...WorldAndEnvironment,
  ...Physics,
  ...AI,
  ...Networking,
  ...Audio,
  ...Performance,
];

export default Advanced;
