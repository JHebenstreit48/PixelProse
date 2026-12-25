import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Graphics/direct3d/basics/fundamentals';
import Setup from '@/routes/individual/modularized/Graphics/direct3d/basics/setup';
import PipelineAndResources from '@/routes/individual/modularized/Graphics/direct3d/basics/pipelineAndResources';
import CommandsAndSync from '@/routes/individual/modularized/Graphics/direct3d/basics/commandsAndSync';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...PipelineAndResources,
  ...CommandsAndSync,
];

export default Basics;
