import type { Subpage } from '@/types/navigation';

const PackageManagement: Subpage = {
  name: 'Package Management',
  subpages: [
    {
      name: 'NuGet',
      path: '/languages/c-family/c-sharp/tools/packages/nuget',
    },
    {
      name: 'Paket',
      path: '/languages/c-family/c-sharp/tools/packages/paket',
    },
    {
      name: 'Chocolatey',
      path: '/languages/c-family/c-sharp/tools/packages/chocolatey',
    },
    {
      name: 'MyGet',
      path: '/languages/c-family/c-sharp/tools/packages/myget',
    },
    {
      name: 'Central Package Management',
      path: '/languages/c-family/c-sharp/tools/packages/central-package-management',
    },
  ],
};

export default PackageManagement;
