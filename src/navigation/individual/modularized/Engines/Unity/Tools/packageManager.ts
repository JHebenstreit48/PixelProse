import type { Subpage } from '@/types/navigation';

const PackageManager: Subpage = {
  name: 'Package Manager',
  subpages: [
    {
      name: 'Packages & Manifests',
      path: '/unity/tools/package-manager/packages-and-manifests',
    },
    {
      name: 'Editor Versions & LTS',
      path: '/unity/tools/package-manager/editor-versions-and-lts',
    },
  ],
};

export default PackageManager;
