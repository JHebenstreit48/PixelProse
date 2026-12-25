import type { Subpage } from '@/types/navigation';

const Implementation: Subpage = {
  name: 'Implementation',
  subpages: [
    {
      name: 'Accel Structures',
      path: '/ray-tracing/advanced/implementation/accel-structures',
    },
    {
      name: 'Raygen/Miss/Hit',
      path: '/ray-tracing/advanced/implementation/raygen-miss-hit',
    },
  ],
};

export default Implementation;
