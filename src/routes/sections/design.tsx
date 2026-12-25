import { RouteObject } from "react-router-dom";

import Levels from '@/routes/individual/topics/Design/levels';
import Mechanics from '@/routes/individual/topics/Design/mechanics';
import Prototyping from '@/routes/individual/topics/Design/prototyping';
import Narrative from '@/routes/individual/topics/Design/narrative';

const design: RouteObject[] = [
  ...Levels,
  ...Mechanics,
  ...Prototyping,
  ...Narrative,
];

export default design;