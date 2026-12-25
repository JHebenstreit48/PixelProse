import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Godot/Basics';
import Advanced from '@/routes/individual/modularized/Engines/Godot/Advanced';
import Tools from '@/routes/individual/modularized/Engines/Godot/Tools';

const Godot: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Tools,
];

export default Godot;
