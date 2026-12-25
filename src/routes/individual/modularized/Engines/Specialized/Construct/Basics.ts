import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Specialized/Construct/Basics/Fundamentals';
import ProjectSetup from '@/routes/individual/modularized/Engines/Specialized/Construct/Basics/ProjectSetup';
import EventSystem from '@/routes/individual/modularized/Engines/Specialized/Construct/Basics/EventSystem';
import ObjectsAndBehaviors from '@/routes/individual/modularized/Engines/Specialized/Construct/Basics/ObjectsAndBehaviors';
import LayoutsAndLayers from '@/routes/individual/modularized/Engines/Specialized/Construct/Basics/LayoutsAndLayers';
import AnimationAndAudio from '@/routes/individual/modularized/Engines/Specialized/Construct/Basics/AnimationAndAudio';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ProjectSetup,
  ...EventSystem,
  ...ObjectsAndBehaviors,
  ...LayoutsAndLayers,
  ...AnimationAndAudio,
];

export default Basics;
