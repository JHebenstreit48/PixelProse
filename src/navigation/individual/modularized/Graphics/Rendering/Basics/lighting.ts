import type { Subpage } from '@/types/navigation';

const Lighting: Subpage = {
  name: 'Lighting',
  subpages: [
    {
      name: 'Lambert & Phong',
      path: '/rendering/basics/lighting/lambert-and-phong',
    },
    {
      name: 'Normals & Tangents',
      path: '/rendering/basics/lighting/normals-and-tangents',
    },
  ],
};

export default Lighting;
