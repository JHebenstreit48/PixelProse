import { RouteObject } from 'react-router-dom';

import Foundations from '@/routes/individual/modularized/Graphics/postProcessing/basics/foundations';
import CoreEffects from '@/routes/individual/modularized/Graphics/postProcessing/basics/coreEffects';
import MotionAndBlur from '@/routes/individual/modularized/Graphics/postProcessing/basics/motionAndBlur';
import VignetteAndAberration from '@/routes/individual/modularized/Graphics/postProcessing/basics/vignetteAndAberration';

const Basics: RouteObject[] = [
  ...Foundations,
  ...CoreEffects,
  ...MotionAndBlur,
  ...VignetteAndAberration,
];

export default Basics;
