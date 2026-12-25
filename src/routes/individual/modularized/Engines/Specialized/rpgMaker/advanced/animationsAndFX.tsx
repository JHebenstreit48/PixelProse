import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const EffekseerBasics = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/animationsAndFX/effekseerBasics'));
const ParticlesAndMotion = lazy(() => import('@/pages/mainTabs/Engines/Specialized/rpgMaker/advanced/animationsAndFX/particlesAndMotion'));

const AnimationsAndFX: RouteObject[] = [
  {
    path: '/rpg-maker/advanced/animations-and-fx/effekseer-basics',
    element: <EffekseerBasics />,
  },
  {
    path: '/rpg-maker/advanced/animations-and-fx/particles-and-motion',
    element: <ParticlesAndMotion />,
  },
];

export default AnimationsAndFX;
