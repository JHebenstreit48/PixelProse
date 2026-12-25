import type { Subpage } from '@/types/navigation';

const BuildAndDeploy: Subpage = {
  name: 'Build & Deploy',
  subpages: [
    {
      name: 'Build Profiles',
      path: '/unity/tools/build-and-deploy/build-profiles',
    },
    {
      name: 'Cloud Build',
      path: '/unity/tools/build-and-deploy/cloud-build',
    },
  ],
};

export default BuildAndDeploy;
