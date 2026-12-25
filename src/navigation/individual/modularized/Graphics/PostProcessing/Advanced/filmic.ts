import type { Subpage } from '@/types/navigation';

const Filmic: Subpage = {
  name: 'Filmic',
  subpages: [
    {
      name: 'Tone Mapping',
      path: '/post-processing/advanced/filmic/tone-mapping',
    },
    {
      name: 'HDR Grading',
      path: '/post-processing/advanced/filmic/hdr-grading',
    },
  ],
};

export default Filmic;
