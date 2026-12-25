import type { Subpage } from '@/types/navigation';

const PhysicsBasics: Subpage = {
  name: 'Physics Basics',
  subpages: [
    {
      name: 'Rigid Bodies',
      path: '/cry/basics/physics-basics/rigid-bodies',
    },
    {
      name: 'Colliders & Constraints',
      path: '/cry/basics/physics-basics/colliders-and-constraints',
    },
  ],
};

export default PhysicsBasics;
