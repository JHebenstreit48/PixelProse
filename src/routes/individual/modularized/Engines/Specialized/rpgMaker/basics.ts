import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/fundamentals';
import ProjectSetup from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/projectSetup';
import MapsAndTiles from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/mapsAndTiles';
import Events from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/events';
import Database from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/database';
import Battles from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/battles';
import UiAndMenus from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/uiAndMenus';
import Audio from '@/routes/individual/modularized/Engines/Specialized/rpgMaker/basics/audio';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ProjectSetup,
  ...MapsAndTiles,
  ...Events,
  ...Database,
  ...Battles,
  ...UiAndMenus,
  ...Audio,
];

export default Basics;
