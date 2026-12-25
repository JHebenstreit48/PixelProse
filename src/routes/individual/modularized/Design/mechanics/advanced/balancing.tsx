import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DifficultyCurve = lazy(() => import('@/pages/mainTabs/Design/mechanics/advanced/balancing/difficultyCurve'));
const TuningAndTelemetry = lazy(() => import('@/pages/mainTabs/Design/mechanics/advanced/balancing/tuningAndTelemetry'));

const Balancing: RouteObject[] = [
  {
    path: '/design/mechanics/advanced/balancing/difficulty-curve',
    element: <DifficultyCurve />,
  },
  {
    path: '/design/mechanics/advanced/balancing/tuning-and-telemetry',
    element: <TuningAndTelemetry />,
  },
];

export default Balancing;
