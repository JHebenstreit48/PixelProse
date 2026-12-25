import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VariablesAndPersistence = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/dataAndSaves/variablesAndPersistence'));
const SaveStructureAndSlots = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/dataAndSaves/saveStructureAndSlots'));

const DataAndSaves: RouteObject[] = [
  {
    path: '/rpg-maker/advanced/data-and-saves/variables-and-persistence',
    element: <VariablesAndPersistence />,
  },
  {
    path: '/rpg-maker/advanced/data-and-saves/save-structure-and-slots',
    element: <SaveStructureAndSlots />,
  },
];

export default DataAndSaves;
