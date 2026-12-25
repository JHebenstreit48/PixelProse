import type { Subpage } from '@/types/navigation';

const BuildAndPackage: Subpage = {
  name: 'Build & Package',
  subpages: [
    {
      name: 'Build/Cook/Package',
      path: '/unreal/tools/build-and-package/build-cook-package',
    },
    {
      name: 'Platforms & Targets',
      path: '/unreal/tools/build-and-package/platforms-and-targets',
    },
  ],
};

export default BuildAndPackage;
