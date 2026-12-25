import type { Subpage } from '@/types/navigation';

const CIAndReports: Subpage = {
  name: 'CI & Reports',
  subpages: [
    {
      name: 'Gauntlet & Commandlets',
      path: '/unreal/testing/ci-and-reports/gauntlet-and-commandlets',
    },
    {
      name: 'Reports & Coverage',
      path: '/unreal/testing/ci-and-reports/reports-and-coverage',
    },
  ],
};

export default CIAndReports;
