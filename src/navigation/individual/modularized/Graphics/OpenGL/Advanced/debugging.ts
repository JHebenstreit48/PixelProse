import type { Subpage } from '@/types/navigation';

const Debugging: Subpage = {
  name: 'Debugging',
  subpages: [
    {
      name: 'KHR_debug',
      path: '/opengl/advanced/debugging/khr-debug',
    },
    {
      name: 'Error Handling',
      path: '/opengl/advanced/debugging/error-handling',
    },
  ],
};

export default Debugging;
