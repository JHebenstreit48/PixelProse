import type { Subpage } from '@/types/navigation';

const DevelopmentTools: Subpage = {
  name: 'Development Tools',
  subpages: [
    {
      name: 'Debugging Tools',
      path: 'languages/c-family/c-plus-plus/tools/dev/debugging',
    },
    {
      name: 'Performance Profiling Tools',
      path: 'languages/c-family/c-plus-plus/tools/dev/performance-profiling',
    },
  ],
};

export default DevelopmentTools;
