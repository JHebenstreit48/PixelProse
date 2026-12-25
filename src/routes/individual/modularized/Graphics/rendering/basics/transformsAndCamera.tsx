import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CoordinateSpaces = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/transformsAndCamera/coordinateSpaces'));
const ViewAndProjection = lazy(() => import('@/pages/mainTabs/Graphics/rendering/basics/transformsAndCamera/viewAndProjection'));

const TransformsAndCamera: RouteObject[] = [
  {
    path: '/rendering/basics/transforms-and-camera/coordinate-spaces',
    element: <CoordinateSpaces />,
  },
  {
    path: '/rendering/basics/transforms-and-camera/view-and-projection',
    element: <ViewAndProjection />,
  },
];

export default TransformsAndCamera;
