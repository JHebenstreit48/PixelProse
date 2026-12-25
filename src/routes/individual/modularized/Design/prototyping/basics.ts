import { RouteObject } from 'react-router-dom';

import Methods from '@/routes/individual/modularized/Design/prototyping/basics/methods';
import Workflow from '@/routes/individual/modularized/Design/prototyping/basics/workflow';
import Playtesting from '@/routes/individual/modularized/Design/prototyping/basics/playtesting';

const Basics: RouteObject[] = [
  ...Methods,
  ...Workflow,
  ...Playtesting,
];

export default Basics;
