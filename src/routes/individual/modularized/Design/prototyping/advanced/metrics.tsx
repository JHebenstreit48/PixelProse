import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Telemetry101 = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/metrics/telemetry101'));
const EventTaxonomy = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/metrics/eventTaxonomy'));
const SDKSetupGAAmplitude = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/metrics/sdkSetupGAAmplitude'));
const DashboardsAndKPIs = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/metrics/dashboardsAndKPIs'));

const Metrics: RouteObject[] = [
  {
    path: '/design/prototyping/advanced/metrics/telemetry-101',
    element: <Telemetry101 />,
  },
  {
    path: '/design/prototyping/advanced/metrics/event-taxonomy',
    element: <EventTaxonomy />,
  },
  {
    path: '/design/prototyping/advanced/metrics/sdk-setup-ga-amplitude',
    element: <SDKSetupGAAmplitude />,
  },
  {
    path: '/design/prototyping/advanced/metrics/dashboards-and-kpis',
    element: <DashboardsAndKPIs />,
  },
];

export default Metrics;
