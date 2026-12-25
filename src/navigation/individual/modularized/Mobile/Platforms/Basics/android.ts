import type { Subpage } from '@/types/navigation';

const Android: Subpage = {
  name: 'Android Fundamentals',
  subpages: [
    {
      name: 'Platform Overview',
      path: '/mobile/platforms/basics/android/overview',
    },
    {
      name: 'Device Fragmentation',
      path: '/mobile/platforms/basics/android/fragmentation',
    },
    {
      name: 'APK vs AAB',
      path: '/mobile/platforms/basics/android/apk-vs-aab',
    },
  ],
};

export default Android;
