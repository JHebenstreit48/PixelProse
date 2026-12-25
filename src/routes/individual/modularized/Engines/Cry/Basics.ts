import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Cry/Basics/Fundamentals';
import ProjectSetup from '@/routes/individual/modularized/Engines/Cry/Basics/ProjectSetup';
import EntitiesAndComponents from '@/routes/individual/modularized/Engines/Cry/Basics/EntitiesAndComponents';
import Scripting from '@/routes/individual/modularized/Engines/Cry/Basics/Scripting';
import RenderingBasics from '@/routes/individual/modularized/Engines/Cry/Basics/RenderingBasics';
import PhysicsBasics from '@/routes/individual/modularized/Engines/Cry/Basics/PhysicsBasics';
import UI from '@/routes/individual/modularized/Engines/Cry/Basics/UI';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ProjectSetup,
  ...EntitiesAndComponents,
  ...Scripting,
  ...RenderingBasics,
  ...PhysicsBasics,
  ...UI,
];

export default Basics;
