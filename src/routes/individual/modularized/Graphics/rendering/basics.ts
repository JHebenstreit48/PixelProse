import { RouteObject } from 'react-router-dom';

import Pipeline from '@/routes/individual/modularized/Graphics/rendering/basics/pipeline';
import TransformsAndCamera from '@/routes/individual/modularized/Graphics/rendering/basics/transformsAndCamera';
import Lighting from '@/routes/individual/modularized/Graphics/rendering/basics/lighting';
import Textures from '@/routes/individual/modularized/Graphics/rendering/basics/textures';
import MeshesAndMaterials from '@/routes/individual/modularized/Graphics/rendering/basics/meshesAndMaterials';
import Framebuffers from '@/routes/individual/modularized/Graphics/rendering/basics/framebuffers';

const Basics: RouteObject[] = [
  ...Pipeline,
  ...TransformsAndCamera,
  ...Lighting,
  ...Textures,
  ...MeshesAndMaterials,
  ...Framebuffers,
];

export default Basics;
