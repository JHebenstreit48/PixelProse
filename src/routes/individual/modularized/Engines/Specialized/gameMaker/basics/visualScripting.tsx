import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DragAndDrop = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/visualScripting/dragAndDrop'));
const ConvertToGML = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/visualScripting/convertToGML'));

const VisualScripting: RouteObject[] = [
  {
    path: '/gamemaker/basics/visual-scripting/drag-and-drop',
    element: <DragAndDrop />,
  },
  {
    path: '/gamemaker/basics/visual-scripting/convert-to-gml',
    element: <ConvertToGML />,
  },
];

export default VisualScripting;
