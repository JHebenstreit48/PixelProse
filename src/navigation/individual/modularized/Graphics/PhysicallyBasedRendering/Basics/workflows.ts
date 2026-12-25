import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'Metallic Workflow',
      path: '/pbr/basics/workflows/metallic-workflow',
    },
    {
      name: 'Specular Workflow',
      path: '/pbr/basics/workflows/specular-workflow',
    },
  ],
};

export default Workflows;
