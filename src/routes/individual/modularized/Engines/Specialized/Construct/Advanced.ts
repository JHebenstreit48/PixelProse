import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/Engines/Specialized/Construct/Advanced/Performance';
import ScriptingAndExtensibility from '@/routes/individual/modularized/Engines/Specialized/Construct/Advanced/ScriptingAndExtensibility';
import PhysicsAndPathfinding from '@/routes/individual/modularized/Engines/Specialized/Construct/Advanced/PhysicsAndPathfinding';
import UIAndData from '@/routes/individual/modularized/Engines/Specialized/Construct/Advanced/UIAndData';
import Multiplayer from '@/routes/individual/modularized/Engines/Specialized/Construct/Advanced/Multiplayer';
import PublishAndMonetize from '@/routes/individual/modularized/Engines/Specialized/Construct/Advanced/PublishAndMonetize';

const Advanced: RouteObject[] = [
  ...Performance,
  ...ScriptingAndExtensibility,
  ...PhysicsAndPathfinding,
  ...UIAndData,
  ...Multiplayer,
  ...PublishAndMonetize,
];

export default Advanced;
