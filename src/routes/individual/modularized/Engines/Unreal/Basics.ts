import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Unreal/Basics/Fundamentals';
import ProjectSetup from '@/routes/individual/modularized/Engines/Unreal/Basics/ProjectSetup';
import GameplayFramework from '@/routes/individual/modularized/Engines/Unreal/Basics/GameplayFramework';
import Blueprints from '@/routes/individual/modularized/Engines/Unreal/Basics/Blueprints';
import InputAndCamera from '@/routes/individual/modularized/Engines/Unreal/Basics/InputAndCamera';
import UI from '@/routes/individual/modularized/Engines/Unreal/Basics/UI';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ProjectSetup,
  ...GameplayFramework,
  ...Blueprints,
  ...InputAndCamera,
  ...UI,
];

export default Basics;
