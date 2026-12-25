import type { Subpage } from '@/types/navigation';

const ExportAndDeploy: Subpage = {
  name: 'Export & Deploy',
  subpages: [
    {
      name: 'Export Presets',
      path: '/godot/tools/export-and-deploy/export-presets',
    },
    {
      name: 'Templates & Platforms',
      path: '/godot/tools/export-and-deploy/templates-and-platforms',
    },
  ],
};

export default ExportAndDeploy;
