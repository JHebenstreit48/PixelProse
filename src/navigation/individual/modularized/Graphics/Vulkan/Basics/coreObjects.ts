import type { Subpage } from '@/types/navigation';

const CoreObjects: Subpage = {
  name: 'Core Objects',
  subpages: [
    {
      name: 'Instance & Device',
      path: '/vulkan/basics/core-objects/instance-and-device',
    },
    {
      name: 'Queues & Cmd Buffers',
      path: '/vulkan/basics/core-objects/queues-and-command-buffers',
    },
  ],
};

export default CoreObjects;
