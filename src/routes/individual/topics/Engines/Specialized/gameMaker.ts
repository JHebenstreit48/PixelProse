import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Specialized/gameMaker/basics';
import Advanced from '@/routes/individual/modularized/Engines/Specialized/gameMaker/advanced';

const GameMaker: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default GameMaker;
