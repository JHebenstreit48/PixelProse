import type { Subpage } from '@/types/navigation';

const Pipeline: Subpage = {
  name: 'Pipeline',
  subpages: [
    {
      name: 'Stages Overview',
      path: '/rendering/basics/pipeline/stages-overview',
    },
    {
      name: 'Draw Calls & Batching',
      path: '/rendering/basics/pipeline/draw-calls-and-batching',
    },
  ],
};

export default Pipeline;
