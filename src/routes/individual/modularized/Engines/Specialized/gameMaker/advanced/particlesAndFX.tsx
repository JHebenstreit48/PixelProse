import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ParticleSystems = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/particlesAndFX/particleSystems'));
const TrailsAndExplosions = lazy(() => import('@/pages/mainTabs/Engines/Specialized/gameMaker/advanced/particlesAndFX/trailsAndExplosions'));

const ParticlesAndFX: RouteObject[] = [
  {
    path: '/gamemaker/advanced/particles-and-fx/particle-systems',
    element: <ParticleSystems />,
  },
  {
    path: '/gamemaker/advanced/particles-and-fx/trails-and-explosions',
    element: <TrailsAndExplosions />,
  },
];

export default ParticlesAndFX;
