import { RouteObject } from "react-router-dom";

import Vulkan from '@/routes/individual/topics/Graphics/vulkan';
import Rendering from '@/routes/individual/topics/Graphics/rendering';
import OpenGL from '@/routes/individual/topics/Graphics/openGL';
import Direct3d from '@/routes/individual/topics/Graphics/direct3d';
import PhysicallyBasedRendering from '@/routes/individual/topics/Graphics/physicallyBasedRendering';
import PostProcessing from '@/routes/individual/topics/Graphics/postProcessing';
import GlobalIllumination from '@/routes/individual/topics/Graphics/globalIllumination';
import RayTracing from '@/routes/individual/topics/Graphics/rayTracing';

const graphics: RouteObject[] = [
  ...Vulkan,
  ...Rendering,
  ...OpenGL,
  ...Direct3d,
  ...PhysicallyBasedRendering,
  ...PostProcessing,
  ...GlobalIllumination,
  ...RayTracing,
];

export default graphics;