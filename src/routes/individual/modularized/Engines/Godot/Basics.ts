import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Godot/Basics/Fundamentals';
import ScenesAndNodes from '@/routes/individual/modularized/Engines/Godot/Basics/ScenesAndNodes';
import Scripting from '@/routes/individual/modularized/Engines/Godot/Basics/Scripting';
import ProjectSetup from '@/routes/individual/modularized/Engines/Godot/Basics/ProjectSetup';
import TwoDEssentials from '@/routes/individual/modularized/Engines/Godot/Basics/2DEssentials';
import UIBasics from '@/routes/individual/modularized/Engines/Godot/Basics/UIBasics';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ScenesAndNodes,
  ...Scripting,
  ...ProjectSetup,
  ...TwoDEssentials,
  ...UIBasics,
];

export default Basics;
