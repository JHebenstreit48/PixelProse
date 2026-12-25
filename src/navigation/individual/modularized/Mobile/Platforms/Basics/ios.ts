import type { Subpage } from '@/types/navigation';

const IOS: Subpage = {
  name: 'iOS Fundamentals',
  subpages: [
    {
      name: 'Platform Overview',
      path: '/mobile/platforms/basics/ios/overview',
    },
    {
      name: 'Devices & OS Versions',
      path: '/mobile/platforms/basics/ios/devices-os',
    },
    {
      name: 'Build Targets & Architectures',
      path: '/mobile/platforms/basics/ios/targets-architectures',
    },
  ],
};

export default IOS;
