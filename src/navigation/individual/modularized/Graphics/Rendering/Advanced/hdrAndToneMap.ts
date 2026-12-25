import type { Subpage } from '@/types/navigation';

const HDRAndToneMap: Subpage = {
  name: 'HDR & Tone Map',
  subpages: [
    {
      name: 'HDR Pipeline',
      path: '/rendering/advanced/hdr-and-tone-map/hdr-pipeline',
    },
    {
      name: 'Tone Mapping',
      path: '/rendering/advanced/hdr-and-tone-map/tone-mapping',
    },
  ],
};

export default HDRAndToneMap;
