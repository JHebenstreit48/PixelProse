import { RouteObject } from 'react-router-dom';

import BuildAndConfig from '@/routes/individual/modularized/Languages/Kotlin/Tools/BuildAndConfig';
import CodegenAndSerialization from '@/routes/individual/modularized/Languages/Kotlin/Tools/CodegenAndSerialization';
import IDEAndLint from '@/routes/individual/modularized/Languages/Kotlin/Tools/IDEAndLint';

const Tools: RouteObject[] = [
  ...BuildAndConfig,
  ...CodegenAndSerialization,
  ...IDEAndLint,
];

export default Tools;
