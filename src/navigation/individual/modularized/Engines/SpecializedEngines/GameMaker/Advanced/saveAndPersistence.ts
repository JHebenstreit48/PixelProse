import type { Subpage } from '@/types/navigation';

const SaveAndPersistence: Subpage = {
  name: 'Save & Persistence',
  subpages: [
    {
      name: 'JSON/INI',
      path: '/gamemaker/advanced/save-and-persistence/json-ini',
    },
    {
      name: 'Buffers & Binary',
      path: '/gamemaker/advanced/save-and-persistence/buffers-and-binary',
    },
  ],
};

export default SaveAndPersistence;
