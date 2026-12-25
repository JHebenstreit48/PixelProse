import type { Subpage } from '@/types/navigation';

const RealTimeGI: Subpage = {
  name: 'Real-Time GI',
  subpages: [
    {
      name: 'LPV',
      path: '/gi/advanced/real-time-gi/lpv',
    },
    {
      name: 'Probe Volumes',
      path: '/gi/advanced/real-time-gi/probe-volumes',
    },
  ],
};

export default RealTimeGI;
