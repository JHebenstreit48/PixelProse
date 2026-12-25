import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CreateAndConfigure = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/projectSetup/createAndConfigure'));
const ResourcesAndFolders = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/projectSetup/resourcesAndFolders'));

const ProjectSetup: RouteObject[] = [
  {
    path: '/rpg-maker/basics/project-setup/create-and-configure',
    element: <CreateAndConfigure />,
  },
  {
    path: '/rpg-maker/basics/project-setup/resources-and-folders',
    element: <ResourcesAndFolders />,
  },
];

export default ProjectSetup;
