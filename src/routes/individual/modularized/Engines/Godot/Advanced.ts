import { RouteObject } from 'react-router-dom';

import Rendering from '@/routes/individual/modularized/Engines/Godot/Advanced/Rendering';
import Physics from '@/routes/individual/modularized/Engines/Godot/Advanced/Physics';
import AIAndNavigation from '@/routes/individual/modularized/Engines/Godot/Advanced/AIAndNavigation';
import Networking from '@/routes/individual/modularized/Engines/Godot/Advanced/Networking';
import Audio from '@/routes/individual/modularized/Engines/Godot/Advanced/Audio';
import UI from '@/routes/individual/modularized/Engines/Godot/Advanced/UI';

const Advanced: RouteObject[] = [
  ...Rendering,
  ...Physics,
  ...AIAndNavigation,
  ...Networking,
  ...Audio,
  ...UI,
];

export default Advanced;
