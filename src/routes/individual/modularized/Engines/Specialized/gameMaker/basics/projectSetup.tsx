import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CreateAndConfigure = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/projectSetup/createAndConfigure'));
const AssetsAndFolders = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/projectSetup/assetsAndFolders'));

const ProjectSetup: RouteObject[] = [
  {
    path: '/gamemaker/basics/project-setup/create-and-configure',
    element: <CreateAndConfigure />,
  },
  {
    path: '/gamemaker/basics/project-setup/assets-and-folders',
    element: <AssetsAndFolders />,
  },
];

export default ProjectSetup;
