import type { Subpage } from '@/types/navigation';

const APIsOverview: Subpage = {
  name: 'APIs Overview',
  subpages: [
    {
      name: 'DXR vs Vulkan RT',
      path: '/ray-tracing/basics/apis-overview/dxr-vs-vulkan-rt',
    },
    {
      name: 'Hardware Accel',
      path: '/ray-tracing/basics/apis-overview/hardware-accel',
    },
  ],
};

export default APIsOverview;
