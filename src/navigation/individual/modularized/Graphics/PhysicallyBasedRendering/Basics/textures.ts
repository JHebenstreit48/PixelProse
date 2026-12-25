import type { Subpage } from '@/types/navigation';

const Textures: Subpage = {
  name: 'Textures',
  subpages: [
    {
      name: 'Albedo / Base Color',
      path: '/pbr/basics/textures/albedo-base-color',
    },
    {
      name: 'Roughness & Metallic',
      path: '/pbr/basics/textures/roughness-and-metallic',
    },
  ],
};

export default Textures;
