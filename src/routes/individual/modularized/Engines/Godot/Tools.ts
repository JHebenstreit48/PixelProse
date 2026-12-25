import { RouteObject } from 'react-router-dom';

import ExportAndDeploy from '@/routes/individual/modularized/Engines/Godot/Tools/ExportAndDeploy';
import CLIAndHeadless from '@/routes/individual/modularized/Engines/Godot/Tools/CLIAndHeadless';
import ProfilerAndDebug from '@/routes/individual/modularized/Engines/Godot/Tools/ProfilerAndDebug';
import Extensions from '@/routes/individual/modularized/Engines/Godot/Tools/Extensions';

const Tools: RouteObject[] = [
  ...ExportAndDeploy,
  ...CLIAndHeadless,
  ...ProfilerAndDebug,
  ...Extensions,
];

export default Tools;
