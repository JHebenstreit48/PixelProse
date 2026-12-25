import type { Subpage } from '@/types/navigation';

import IssueTracking from '@/navigation/individual/modularized/ToolsAndTesting/Tools/ProjectManagement/Advanced/issueTracking';
import PlanningAndHandoff from '@/navigation/individual/modularized/ToolsAndTesting/Tools/ProjectManagement/Advanced/planningAndHandoff';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    IssueTracking,
    PlanningAndHandoff,
  ],
};

export default Advanced;
