import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CreateAndConfigure = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/projectSetup/createAndConfigure'));
const FilesAndFolders = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/projectSetup/filesAndFolders'));

const ProjectSetup: RouteObject[] = [
  {
    path: '/renpy/basics/project-setup/create-and-configure',
    element: <CreateAndConfigure />,
  },
  {
    path: '/renpy/basics/project-setup/files-and-folders',
    element: <FilesAndFolders />,
  },
];

export default ProjectSetup;
