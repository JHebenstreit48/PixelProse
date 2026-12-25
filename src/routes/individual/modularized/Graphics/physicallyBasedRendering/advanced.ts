import { RouteObject } from 'react-router-dom';

import Brdf from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/advanced/brdf';
import Ibl from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/advanced/ibl';
import Pipelines from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/advanced/pipelines';
import Optimization from '@/routes/individual/modularized/Graphics/physicallyBasedRendering/advanced/optimization';

const Advanced: RouteObject[] = [
  ...Brdf,
  ...Ibl,
  ...Pipelines,
  ...Optimization,
];

export default Advanced;
