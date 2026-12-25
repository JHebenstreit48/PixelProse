import type { Subpage } from '@/types/navigation';

const Techniques: Subpage = {
  name: 'Techniques',
  subpages: [
    {
      name: 'Deferred Rendering',
      path: '/vulkan/basics/techniques/deferred-rendering',
    },
    {
      name: 'Descriptor Sets',
      path: '/vulkan/basics/techniques/descriptor-sets',
    },
  ],
};

export default Techniques;
