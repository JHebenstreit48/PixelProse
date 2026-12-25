import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Assertions & Lifecycle',
      path: '/unity/testing/authoring/assertions-and-lifecycle',
    },
    {
      name: 'Scene Setup & Teardown',
      path: '/unity/testing/authoring/scene-setup-and-teardown',
    },
  ],
};

export default Authoring;
