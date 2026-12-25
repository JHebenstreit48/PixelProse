import type { Subpage } from '@/types/navigation';

const Denoising: Subpage = {
  name: 'Denoising',
  subpages: [
    {
      name: 'Spatial',
      path: '/ray-tracing/advanced/denoising/spatial',
    },
    {
      name: 'Temporal',
      path: '/ray-tracing/advanced/denoising/temporal',
    },
  ],
};

export default Denoising;
