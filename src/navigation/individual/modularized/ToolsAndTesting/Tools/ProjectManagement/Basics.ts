import type { Subpage } from '@/types/navigation';

import ProductionTracking from '@/navigation/individual/modularized/ToolsAndTesting/Tools/ProjectManagement/Basics/productionTracking';
import SprintsAndMeetings from '@/navigation/individual/modularized/ToolsAndTesting/Tools/ProjectManagement/Basics/sprintsAndMeetings';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    ProductionTracking,
    SprintsAndMeetings,
  ],
};

export default Basics;
