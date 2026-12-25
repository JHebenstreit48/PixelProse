import { RouteObject } from 'react-router-dom';

import Construct from '@/routes/individual/topics/Engines/Specialized/construct';
import RpgMaker from '@/routes/individual/topics/Engines/Specialized/rpgMaker';
import RenPy from '@/routes/individual/topics/Engines/Specialized/renPy';
import GameMaker from '@/routes/individual/topics/Engines/Specialized/gameMaker';

const Specialized: RouteObject[] = [
  ...Construct,
  ...RpgMaker,
  ...RenPy,
  ...GameMaker,
];

export default Specialized;
