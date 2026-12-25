import { RouteObject } from 'react-router-dom';

import Foundations from '@/routes/individual/modularized/Design/mechanics/basics/foundations';
import GoalsAndRewards from '@/routes/individual/modularized/Design/mechanics/basics/goalsAndRewards';
import Loops from '@/routes/individual/modularized/Design/mechanics/basics/loops';

const Basics: RouteObject[] = [
  ...Foundations,
  ...GoalsAndRewards,
  ...Loops,
];

export default Basics;
