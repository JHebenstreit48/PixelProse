import type { Subpage } from '@/types/navigation';

const Economy: Subpage = {
  name: 'Economy',
  subpages: [
    {
      name: 'Resource Curves',
      path: '/design/mechanics/advanced/economy/resource-curves',
    },
    {
      name: 'Sinks & Sources',
      path: '/design/mechanics/advanced/economy/sinks-and-sources',
    },
  ],
};

export default Economy;
