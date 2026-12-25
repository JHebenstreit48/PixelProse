import type { Subpage } from '@/types/navigation';

const Audio: Subpage = {
  name: 'Audio',
  subpages: [
    {
      name: 'Audio Mixer',
      path: '/unreal/advanced/audio/audio-mixer',
    },
    {
      name: 'Spatial Audio & Cues',
      path: '/unreal/advanced/audio/spatial-audio-and-cues',
    },
  ],
};

export default Audio;
