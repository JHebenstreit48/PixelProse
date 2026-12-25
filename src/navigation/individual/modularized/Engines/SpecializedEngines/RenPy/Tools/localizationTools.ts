import type { Subpage } from '@/types/navigation';

const LocalizationTools: Subpage = {
  name: 'Localization Tools',
  subpages: [
    {
      name: 'Extract & Generate',
      path: '/renpy/tools/localization-tools/extract-and-generate',
    },
    {
      name: 'Review & Merge',
      path: '/renpy/tools/localization-tools/review-and-merge',
    },
  ],
};

export default LocalizationTools;
