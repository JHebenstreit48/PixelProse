import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StructsAndMethods = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/dataAndPatterns/structsAndMethods'));
const DsStructures = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/dataAndPatterns/dsStructures'));

const DataAndPatterns: RouteObject[] = [
  {
    path: '/gamemaker/advanced/data-and-patterns/structs-and-methods',
    element: <StructsAndMethods />,
  },
  {
    path: '/gamemaker/advanced/data-and-patterns/ds-structures',
    element: <DsStructures />,
  },
];

export default DataAndPatterns;
