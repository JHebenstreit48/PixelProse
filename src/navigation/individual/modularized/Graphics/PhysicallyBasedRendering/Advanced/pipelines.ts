import type { Subpage } from '@/types/navigation';

const Pipelines: Subpage = {
  name: 'Pipelines',
  subpages: [
    {
      name: 'Forward',
      path: '/pbr/advanced/pipelines/forward',
    },
    {
      name: 'Deferred',
      path: '/pbr/advanced/pipelines/deferred',
    },
  ],
};

export default Pipelines;
