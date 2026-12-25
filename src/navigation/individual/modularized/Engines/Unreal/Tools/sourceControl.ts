import type { Subpage } from '@/types/navigation';

const SourceControl: Subpage = {
  name: 'Source Control',
  subpages: [
    {
      name: 'Perforce/Git',
      path: '/unreal/tools/source-control/perforce-and-git',
    },
    {
      name: 'Locks & Branches',
      path: '/unreal/tools/source-control/locks-and-branches',
    },
  ],
};

export default SourceControl;
