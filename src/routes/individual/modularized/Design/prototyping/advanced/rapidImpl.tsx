import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const InputHarnesses = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/rapidImpl/inputHarnesses'));
const MockDataAndFakes = lazy(() => import('@/pages/mainTabs/Design/prototyping/advanced/rapidImpl/mockDataAndFakes'));

const RapidImpl: RouteObject[] = [
  {
    path: '/design/prototyping/advanced/rapid-impl/input-harnesses',
    element: <InputHarnesses />,
  },
  {
    path: '/design/prototyping/advanced/rapid-impl/mock-data-and-fakes',
    element: <MockDataAndFakes />,
  },
];

export default RapidImpl;
