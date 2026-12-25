import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking',
  subpages: [
    {
      name: 'Replication',
      path: '/unreal/advanced/networking/replication',
    },
    {
      name: 'Dedicated Servers',
      path: '/unreal/advanced/networking/dedicated-servers',
    },
  ],
};

export default Networking;
