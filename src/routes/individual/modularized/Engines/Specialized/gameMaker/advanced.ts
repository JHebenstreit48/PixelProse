import { RouteObject } from 'react-router-dom';

import Rendering from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/rendering';
import CamerasAndViews from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/camerasAndViews';
import ParticlesAndFX from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/particlesAndFX';
import DataAndPatterns from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/dataAndPatterns';
import Physics from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/physics';
import PathsAndNavigation from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/pathsAndNavigation';
import AsyncAndNetworking from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/asyncAndNetworking';
import SaveAndPersistence from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/saveAndPersistence';
import Performance from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced/performance';

const Advanced: RouteObject[] = [
  ...Rendering,
  ...CamerasAndViews,
  ...ParticlesAndFX,
  ...DataAndPatterns,
  ...Physics,
  ...PathsAndNavigation,
  ...AsyncAndNetworking,
  ...SaveAndPersistence,
  ...Performance,
];

export default Advanced;
