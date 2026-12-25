import type { Subpage } from '@/types/navigation';

const BRDF: Subpage = {
  name: 'BRDF',
  subpages: [
    {
      name: 'GGX & Microfacet',
      path: '/pbr/advanced/brdf/ggx-and-microfacet',
    },
    {
      name: 'Fresnel (Schlick)',
      path: '/pbr/advanced/brdf/fresnel-schlick',
    },
  ],
};

export default BRDF;
