import type { Subpage } from '@/types/navigation';

const BuildAndExport: Subpage = {
  name: 'Build & Export',
  subpages: [
    {
      name: 'Desktop Targets',
      path: '/renpy/tools/build-and-export/desktop-targets',
    },
    {
      name: 'Android Build & Signing',
      path: '/renpy/tools/build-and-export/android-build-and-signing',
    },
  ],
};

export default BuildAndExport;
