import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation',
  subpages: [
    {
      name: 'Automation Tools',
      path: '/lua/testing/automation/automation-tools',
    },
    {
      name: 'Test Suites',
      path: '/lua/testing/automation/test-suites',
    },
  ],
};

export default Automation;
