import type { Subpage } from '@/types/navigation';

const Determinism: Subpage = {
  name: 'Determinism',
  subpages: [
    {
      name: 'Seeded RNG Patterns',
      path: '/javascript/game-dev/advanced/determinism/seeded-rng-patterns',
    },
    {
      name: 'Fixed-Step Simulation',
      path: '/javascript/game-dev/advanced/determinism/fixed-step-simulation',
    },
  ],
};

export default Determinism;
