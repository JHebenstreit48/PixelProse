import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const JSONINI = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/saveAndPersistence/jsonINI'));
const BuffersAndBinary = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/saveAndPersistence/buffersAndBinary'));

const SaveAndPersistence: RouteObject[] = [
  {
    path: '/gamemaker/advanced/save-and-persistence/json-ini',
    element: <JSONINI />,
  },
  {
    path: '/gamemaker/advanced/save-and-persistence/buffers-and-binary',
    element: <BuffersAndBinary />,
  },
];

export default SaveAndPersistence;
