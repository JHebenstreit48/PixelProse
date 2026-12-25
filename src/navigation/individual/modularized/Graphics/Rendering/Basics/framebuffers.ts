import type { Subpage } from '@/types/navigation';

const Framebuffers: Subpage = {
  name: 'Framebuffers',
  subpages: [
    {
      name: 'Depth & Stencil',
      path: '/rendering/basics/framebuffers/depth-and-stencil',
    },
    {
      name: 'Render Targets',
      path: '/rendering/basics/framebuffers/render-targets',
    },
  ],
};

export default Framebuffers;
