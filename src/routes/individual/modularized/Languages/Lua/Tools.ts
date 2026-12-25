import { RouteObject } from 'react-router-dom';

import Libraries from '@/routes/individual/modularized/Languages/Lua/Tools/Libraries';
import DevTools from '@/routes/individual/modularized/Languages/Lua/Tools/DevTools';

const Tools: RouteObject[] = [
  ...Libraries,
  ...DevTools,
];

export default Tools;
