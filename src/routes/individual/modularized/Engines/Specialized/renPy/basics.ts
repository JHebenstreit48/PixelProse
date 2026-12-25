import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Engines/Specialized/renPy/basics/fundamentals';
import ProjectSetup from '@/routes/individual/modularized/Engines/Specialized/renPy/basics/projectSetup';
import ScriptBasics from '@/routes/individual/modularized/Engines/Specialized/renPy/basics/scriptBasics';
import FlowControl from '@/routes/individual/modularized/Engines/Specialized/renPy/basics/flowControl';
import CharactersAndAssets from '@/routes/individual/modularized/Engines/Specialized/renPy/basics/charactersAndAssets';
import AudioBasics from '@/routes/individual/modularized/Engines/Specialized/renPy/basics/audioBasics';
import SavesAndState from '@/routes/individual/modularized/Engines/Specialized/renPy/basics/savesAndState';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ProjectSetup,
  ...ScriptBasics,
  ...FlowControl,
  ...CharactersAndAssets,
  ...AudioBasics,
  ...SavesAndState,
];

export default Basics;
