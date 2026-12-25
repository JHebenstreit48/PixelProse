import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CollectionsAndStreams = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/Collections/CollectionsAndStreams'));
const OptionalAndNull = lazy(() => import('@/pages/mainTabs/Languages/Java/Basics/Collections/OptionalAndNull'));

const Collections: RouteObject[] = [
  {
    path: '/languages/java/basics/collections/collections-and-streams',
    element: <CollectionsAndStreams />,
  },
  {
    path: '/languages/java/basics/collections/optional-and-null',
    element: <OptionalAndNull />,
  },
];

export default Collections;
