import { RouteObject } from "react-router-dom";

import Unity from '@/routes/individual/topics/Engines/unity';
import Godot from '@/routes/individual/topics/Engines/godot';
import Unreal from '@/routes/individual/topics/Engines/unreal';
import Cry from '@/routes/individual/topics/Engines/cry';
import Specialized from '@/routes/individual/topics/Engines/specialized';

const engine: RouteObject[] = [
  ...Unity,
  ...Godot,
  ...Unreal,
  ...Cry,
  ...Specialized,
];

export default engine;