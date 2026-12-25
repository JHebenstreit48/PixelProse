import type { Subpage } from '@/types/navigation';

const ModulesAndIO: Subpage = {
  name: 'Modules & IO',
  subpages: [
    {
      name: 'Modules & require',
      path: '/lua/basics/modules-and-io/modules-and-require',
    },
    {
      name: 'IO Basics',
      path: '/lua/basics/modules-and-io/io-basics',
    },
    {
      name: 'Package Paths',
      path: '/lua/basics/modules-and-io/package-paths',
    },
  ],
};

export default ModulesAndIO;
