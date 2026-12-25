import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TilesetsAndRegions = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/mapsAndTiles/tilesetsAndRegions'));
const ParallaxAndAutoTiles = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/basics/mapsAndTiles/parallaxAndAutoTiles'));

const MapsAndTiles: RouteObject[] = [
  {
    path: '/rpg-maker/basics/maps-and-tiles/tilesets-and-regions',
    element: <TilesetsAndRegions />,
  },
  {
    path: '/rpg-maker/basics/maps-and-tiles/parallax-and-autotiles',
    element: <ParallaxAndAutoTiles />,
  },
];

export default MapsAndTiles;
