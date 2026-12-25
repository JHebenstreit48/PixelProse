import type { Subpage } from '@/types/navigation';

const AI: Subpage = {
  name: 'AI',
  subpages: [
    {
      name: 'Behavior Trees',
      path: '/unreal/advanced/ai/behavior-trees',
    },
    {
      name: 'Blackboard & Perception',
      path: '/unreal/advanced/ai/blackboard-and-perception',
    },
  ],
};

export default AI;
