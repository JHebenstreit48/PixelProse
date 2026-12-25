import { RouteObject } from 'react-router-dom';

import GettingStarted from '@/routes/individual/modularized/Graphics/OpenGL/basics/gettingStarted';
import Fundamentals from '@/routes/individual/modularized/Graphics/OpenGL/basics/fundamentals';
import BuffersAndObjects from '@/routes/individual/modularized/Graphics/OpenGL/basics/buffersAndObjects';
import Techniques from '@/routes/individual/modularized/Graphics/OpenGL/basics/techniques';

const Basics: RouteObject[] = [
  ...GettingStarted,
  ...Fundamentals,
  ...BuffersAndObjects,
  ...Techniques,
];

export default Basics;
