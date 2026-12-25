import type { Subpage } from '@/types/navigation';

const Textures: Subpage = {
  name: 'Textures',
  subpages: [
    {
      name: 'Samplers & Filtering',
      path: '/rendering/basics/textures/samplers-and-filtering',
    },
    {
      name: 'Mipmaps & Anisotropy',
      path: '/rendering/basics/textures/mipmaps-and-anisotropy',
    },
  ],
};

export default Textures;
