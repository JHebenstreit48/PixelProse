import type { Subpage } from '@/types/navigation';

const Metrics: Subpage = {
  name: 'Metrics',
  subpages: [
    {
      name: 'Telemetry 101',
      path: '/design/prototyping/advanced/metrics/telemetry-101',
    },
    {
      name: 'Event Taxonomy',
      path: '/design/prototyping/advanced/metrics/event-taxonomy',
    },
    {
      name: 'SDK Setup (GA/Amplitude)',
      path: '/design/prototyping/advanced/metrics/sdk-setup-ga-amplitude',
    },
    {
      name: 'Dashboards & KPIs',
      path: '/design/prototyping/advanced/metrics/dashboards-and-kpis',
    },
  ],
};

export default Metrics;
