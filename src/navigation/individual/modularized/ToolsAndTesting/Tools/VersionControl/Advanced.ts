import type { Subpage } from '@/types/navigation';

import MergeConflicts from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VersionControl/Advanced/mergeConflicts';
import HostingAndRemotes from '@/navigation/individual/modularized/ToolsAndTesting/Tools/VersionControl/Advanced/hostingAndRemotes';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    MergeConflicts,
    HostingAndRemotes,
  ],
};

export default Advanced;
