import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Advanced/performance';
import ScriptingAndExtensibility from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Advanced/scriptingAndExtensibility';
import PhysicsAndPathfinding from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Advanced/physicsAndPathfinding';
import UIAndData from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Advanced/uiAndData';
import Multiplayer from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Advanced/multiplayer';
import PublishAndMonetize from '@/navigation/individual/modularized/Engines/SpecializedEngines/Construct/Advanced/publishAndMonetize';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    ScriptingAndExtensibility,
    PhysicsAndPathfinding,
    UIAndData,
    Multiplayer,
    PublishAndMonetize,
  ],
};

export default Advanced;
