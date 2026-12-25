import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MusicAndSound = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/audioBasics/musicAndSound'));
const VoiceAndChannels = lazy(() => import('@/pages/mainTabs/Engines/Specialized/renPy/basics/audioBasics/voiceAndChannels'));

const AudioBasics: RouteObject[] = [
  {
    path: '/renpy/basics/audio-basics/music-and-sound',
    element: <MusicAndSound />,
  },
  {
    path: '/renpy/basics/audio-basics/voice-and-channels',
    element: <VoiceAndChannels />,
  },
];

export default AudioBasics;
