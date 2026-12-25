import type { Subpage } from '@/types/navigation';

const PreviewAndDebug: Subpage = {
  name: 'Preview & Debug',
  subpages: [
    {
      name: 'Remote Preview',
      path: '/construct/tools/preview-and-debug/remote-preview',
    },
    {
      name: 'Event Debugger',
      path: '/construct/tools/preview-and-debug/event-debugger',
    },
  ],
};

export default PreviewAndDebug;
