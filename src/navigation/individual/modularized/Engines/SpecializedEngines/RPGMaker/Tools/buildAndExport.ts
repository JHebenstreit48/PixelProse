import type { Subpage } from '@/types/navigation';

const BuildAndExport: Subpage = {
  name: 'Build & Export',
  subpages: [
    {
      name: 'Desktop Targets',
      path: '/rpg-maker/tools/build-and-export/desktop-targets',
    },
    {
      name: 'Mobile & Web',
      path: '/rpg-maker/tools/build-and-export/mobile-and-web',
    },
  ],
};

export default BuildAndExport;
