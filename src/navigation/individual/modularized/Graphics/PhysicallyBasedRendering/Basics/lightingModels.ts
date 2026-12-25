import type { Subpage } from '@/types/navigation';

const LightingModels: Subpage = {
  name: 'Lighting Models',
  subpages: [
    {
      name: 'Diffuse Basics',
      path: '/pbr/basics/lighting-models/diffuse-basics',
    },
    {
      name: 'Specular Basics',
      path: '/pbr/basics/lighting-models/specular-basics',
    },
  ],
};

export default LightingModels;
