import type { Subpage } from '@/types/navigation';

const PreviewAndDebug: Subpage = {
  name: 'Preview & Debug',
  subpages: [
    {
      name: 'Debugger & Logs',
      path: '/gamemaker/tools/preview-and-debug/debugger-and-logs',
    },
    {
      name: 'Remote Preview',
      path: '/gamemaker/tools/preview-and-debug/remote-preview',
    },
  ],
};

export default PreviewAndDebug;
