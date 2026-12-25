import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ReflectionsAndRefractions = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/basics/coreIdeas/reflectionsAndRefractions'));
const ShadowsAndCaustics = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/basics/coreIdeas/shadowsAndCaustics'));

const CoreIdeas: RouteObject[] = [
  {
    path: '/ray-tracing/basics/core-ideas/reflections-and-refractions',
    element: <ReflectionsAndRefractions />,
  },
  {
    path: '/ray-tracing/basics/core-ideas/shadows-and-caustics',
    element: <ShadowsAndCaustics />,
  },
];

export default CoreIdeas;
