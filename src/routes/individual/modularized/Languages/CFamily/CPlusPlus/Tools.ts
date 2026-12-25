import { RouteObject } from 'react-router-dom';

import LibrariesAndFrameworks from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Tools/LibrariesAndFrameworks';
import DevelopmentTools from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Tools/DevelopmentTools';

const Tools: RouteObject[] = [
  ...LibrariesAndFrameworks,
  ...DevelopmentTools,
];

export default Tools;
