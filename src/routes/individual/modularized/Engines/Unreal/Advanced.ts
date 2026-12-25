import { RouteObject } from 'react-router-dom';

import Rendering from '@/routes/individual/modularized/Engines/Unreal/Advanced/Rendering';
import MaterialsAndShaders from '@/routes/individual/modularized/Engines/Unreal/Advanced/MaterialsAndShaders';
import Physics from '@/routes/individual/modularized/Engines/Unreal/Advanced/Physics';
import AI from '@/routes/individual/modularized/Engines/Unreal/Advanced/AI';
import Navigation from '@/routes/individual/modularized/Engines/Unreal/Advanced/Navigation';
import Networking from '@/routes/individual/modularized/Engines/Unreal/Advanced/Networking';
import Audio from '@/routes/individual/modularized/Engines/Unreal/Advanced/Audio';
import WorldAndStreaming from '@/routes/individual/modularized/Engines/Unreal/Advanced/WorldAndStreaming';
import Performance from '@/routes/individual/modularized/Engines/Unreal/Advanced/Performance';

const Advanced: RouteObject[] = [
  ...Rendering,
  ...MaterialsAndShaders,
  ...Physics,
  ...AI,
  ...Navigation,
  ...Networking,
  ...Audio,
  ...WorldAndStreaming,
  ...Performance,
];

export default Advanced;
