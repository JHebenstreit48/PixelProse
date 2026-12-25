import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CharactersAndNames = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/charactersAndAssets/charactersAndNames'));
const ImagesAndDisplayables = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/charactersAndAssets/imagesAndDisplayables'));

const CharactersAndAssets: RouteObject[] = [
  {
    path: '/renpy/basics/characters-and-assets/characters-and-names',
    element: <CharactersAndNames />,
  },
  {
    path: '/renpy/basics/characters-and-assets/images-and-displayables',
    element: <ImagesAndDisplayables />,
  },
];

export default CharactersAndAssets;
