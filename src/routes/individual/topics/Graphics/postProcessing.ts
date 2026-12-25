import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Graphics/postProcessing/basics';
import Advanced from '@/routes/individual/modularized/Graphics/postProcessing/advanced';

const PostProcessing: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default PostProcessing;
