import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ClassesAndObjects = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/OOP/ClassesAndObjects'));
const InterfacesAndGenerics = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/OOP/InterfacesAndGenerics'));

const OOP: RouteObject[] = [
  {
    path: '/languages/java/basics/oop/classes-and-objects',
    element: <ClassesAndObjects />,
  },
  {
    path: '/languages/java/basics/oop/interfaces-and-generics',
    element: <InterfacesAndGenerics />,
  },
];

export default OOP;
