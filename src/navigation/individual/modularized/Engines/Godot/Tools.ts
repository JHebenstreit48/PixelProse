import type { Subpage } from '@/types/navigation';

import ExportAndDeploy from '@/navigation/individual/modularized/Engines/Godot/Tools/exportAndDeploy';
import CLIAndHeadless from '@/navigation/individual/modularized/Engines/Godot/Tools/cliAndHeadless';
import ProfilerAndDebug from '@/navigation/individual/modularized/Engines/Godot/Tools/profilerAndDebug';
import Extensions from '@/navigation/individual/modularized/Engines/Godot/Tools/extensions';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    ExportAndDeploy,
    CLIAndHeadless,
    ProfilerAndDebug,
    Extensions,
  ],
};

export default Tools;
