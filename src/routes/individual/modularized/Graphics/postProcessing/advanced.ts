import { RouteObject } from 'react-router-dom';

import ScreenSpace from '@/routes/individual/modularized/Graphics/postProcessing/advanced/screenSpace';
import Filmic from '@/routes/individual/modularized/Graphics/postProcessing/advanced/filmic';
import Performance from '@/routes/individual/modularized/Graphics/postProcessing/advanced/performance';

const Advanced: RouteObject[] = [
  ...ScreenSpace,
  ...Filmic,
  ...Performance,
];

export default Advanced;
