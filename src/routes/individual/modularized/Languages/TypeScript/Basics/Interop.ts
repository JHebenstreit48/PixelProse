import { RouteObject } from 'react-router-dom';

import DOMAndWorkers from '@/routes/individual/modularized/Languages/TypeScript/Basics/Interop/DOMAndWorkers';
import GraphicsAndAudio from '@/routes/individual/modularized/Languages/TypeScript/Basics/Interop/GraphicsAndAudio';

const Interop: RouteObject[] = [
  ...DOMAndWorkers,
  ...GraphicsAndAudio,
];

export default Interop;
