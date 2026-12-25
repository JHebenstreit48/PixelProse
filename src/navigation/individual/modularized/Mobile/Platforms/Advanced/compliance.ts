import type { Subpage } from '@/types/navigation';

const Compliance: Subpage = {
  name: 'Platform Compliance',
  subpages: [
    {
      name: 'iOS Review Edge Cases',
      path: '/mobile/platforms/advanced/compliance/ios-review-edge-cases',
    },
    {
      name: 'Play Store Policies',
      path: '/mobile/platforms/advanced/compliance/play-policies',
    },
  ],
};

export default Compliance;
