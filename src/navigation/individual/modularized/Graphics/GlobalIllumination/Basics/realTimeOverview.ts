import type { Subpage } from '@/types/navigation';

const RealTimeOverview: Subpage = {
  name: 'Real-Time (Overview)',
  subpages: [
    {
      name: 'LPV Overview',
      path: '/gi/basics/real-time-overview/lpv-overview',
    },
    {
      name: 'Probe Volumes Overview',
      path: '/gi/basics/real-time-overview/probe-volumes-overview',
    },
  ],
};

export default RealTimeOverview;
