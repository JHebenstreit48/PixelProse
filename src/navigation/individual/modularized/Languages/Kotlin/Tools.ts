import type { Subpage } from '@/types/navigation';

import BuildAndConfig from '@/navigation/individual/modularized/Languages/Kotlin/Tools/buildAndConfig';
import CodegenAndSerialization from '@/navigation/individual/modularized/Languages/Kotlin/Tools/codegenAndSerialization';
import IDEAndLint from '@/navigation/individual/modularized/Languages/Kotlin/Tools/ideAndLint';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    BuildAndConfig,
    CodegenAndSerialization,
    IDEAndLint,
  ],
};

export default Tools;
