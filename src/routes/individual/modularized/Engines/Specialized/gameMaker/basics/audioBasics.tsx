import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SoundsAndMusic = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/audioBasics/soundsAndMusic'));
const MixersAndEffects = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/basics/audioBasics/mixersAndEffects'));

const AudioBasics: RouteObject[] = [
  {
    path: '/gamemaker/basics/audio-basics/sounds-and-music',
    element: <SoundsAndMusic />,
  },
  {
    path: '/gamemaker/basics/audio-basics/mixers-and-effects',
    element: <MixersAndEffects />,
  },
];

export default AudioBasics;
