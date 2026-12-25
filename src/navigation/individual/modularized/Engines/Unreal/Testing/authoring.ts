import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Assertions & Latent',
      path: '/unreal/testing/authoring/assertions-and-latent',
    },
    {
      name: 'Fixtures & Test Worlds',
      path: '/unreal/testing/authoring/fixtures-and-test-worlds',
    },
  ],
};

export default Authoring;
