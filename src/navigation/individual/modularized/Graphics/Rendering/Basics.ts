import type { Subpage } from '@/types/navigation';

import Pipeline from '@/navigation/individual/modularized/Graphics/Rendering/Basics/pipeline';
import TransformsAndCamera from '@/navigation/individual/modularized/Graphics/Rendering/Basics/transformsAndCamera';
import Lighting from '@/navigation/individual/modularized/Graphics/Rendering/Basics/lighting';
import Textures from '@/navigation/individual/modularized/Graphics/Rendering/Basics/textures';
import MeshesAndMaterials from '@/navigation/individual/modularized/Graphics/Rendering/Basics/meshesAndMaterials';
import Framebuffers from '@/navigation/individual/modularized/Graphics/Rendering/Basics/framebuffers';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Pipeline,
    TransformsAndCamera,
    Lighting,
    Textures,
    MeshesAndMaterials,
    Framebuffers,
  ],
};

export default Basics;
