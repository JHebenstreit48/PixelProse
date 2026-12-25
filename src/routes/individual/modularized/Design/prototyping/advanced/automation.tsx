import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CIForPrototypes = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/automation/ciForPrototypes'));
const ExperimentFlags = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/automation/experimentFlags'));

const Automation: RouteObject[] = [
  {
    path: '/design/prototyping/advanced/automation/ci-for-prototypes',
    element: <CIForPrototypes />,
  },
  {
    path: '/design/prototyping/advanced/automation/experiment-flags',
    element: <ExperimentFlags />,
  },
];

export default Automation;
