import type { Subpage } from '@/types/navigation';

const Balancing: Subpage = {
  name: 'Balancing',
  subpages: [
    {
      name: 'Difficulty Curve',
      path: '/design/mechanics/advanced/balancing/difficulty-curve',
    },
    {
      name: 'Tuning & Telemetry',
      path: '/design/mechanics/advanced/balancing/tuning-and-telemetry',
    },
  ],
};

export default Balancing;
