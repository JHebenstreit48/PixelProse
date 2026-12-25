import { RouteObject } from 'react-router-dom';

import Principles from '@/routes/individual/modularized/Design/Levels/Basics/Principles';
import LayoutAndBlocking from '@/routes/individual/modularized/Design/Levels/Basics/LayoutAndBlocking';
import Encounters from '@/routes/individual/modularized/Design/Levels/Basics/Encounters';
import LevelEditors from '@/routes/individual/modularized/Design/Levels/Basics/levelEditors';

const Basics: RouteObject[] = [
  ...Principles,
  ...LayoutAndBlocking,
  ...Encounters,
  ...LevelEditors,
];

export default Basics;
