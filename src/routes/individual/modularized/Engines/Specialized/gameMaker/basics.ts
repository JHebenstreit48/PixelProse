import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/fundamentals';
import ProjectSetup from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/projectSetup';
import SpritesAndAnimation from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/spritesAndAnimation';
import ObjectsAndEvents from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/objectsAndEvents';
import RoomsAndLayers from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/roomsAndLayers';
import GmlBasics from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/gmlBasics';
import VisualScripting from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/visualScripting';
import AudioBasics from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics/audioBasics';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ProjectSetup,
  ...SpritesAndAnimation,
  ...ObjectsAndEvents,
  ...RoomsAndLayers,
  ...GmlBasics,
  ...VisualScripting,
  ...AudioBasics,
];

export default Basics;
