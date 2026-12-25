import { RouteObject } from 'react-router-dom';

import Rendering from '@/routes/individual/modularized/Engines/Unity/Advanced/Rendering';
import Lighting from '@/routes/individual/modularized/Engines/Unity/Advanced/Lighting';
import Physics from '@/routes/individual/modularized/Engines/Unity/Advanced/Physics';
import AIAndNavigation from '@/routes/individual/modularized/Engines/Unity/Advanced/AIAndNavigation';
import Networking from '@/routes/individual/modularized/Engines/Unity/Advanced/Networking';
import Audio from '@/routes/individual/modularized/Engines/Unity/Advanced/Audio';
import DOTSAndJobs from '@/routes/individual/modularized/Engines/Unity/Advanced/DOTSAndJobs';

const Advanced: RouteObject[] = [
  ...Rendering,
  ...Lighting,
  ...Physics,
  ...AIAndNavigation,
  ...Networking,
  ...Audio,
  ...DOTSAndJobs,
];

export default Advanced;
