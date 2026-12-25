import type { Subpage } from '@/types/navigation';

const ScreenSpace: Subpage = {
  name: 'Screen Space',
  subpages: [
    {
      name: 'SSAO',
      path: '/post-processing/advanced/screen-space/ssao',
    },
    {
      name: 'SSR',
      path: '/post-processing/advanced/screen-space/ssr',
    },
  ],
};

export default ScreenSpace;
