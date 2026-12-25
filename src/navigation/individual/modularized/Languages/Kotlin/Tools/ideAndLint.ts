import type { Subpage } from '@/types/navigation';

const IDEAndLint: Subpage = {
  name: 'IDE & Lint',
  subpages: [
    {
      name: 'IntelliJ Setup',
      path: '/kotlin/tools/ide-and-lint/intellij-setup',
    },
    {
      name: 'ktlint & detekt',
      path: '/kotlin/tools/ide-and-lint/ktlint-and-detekt',
    },
  ],
};

export default IDEAndLint;
