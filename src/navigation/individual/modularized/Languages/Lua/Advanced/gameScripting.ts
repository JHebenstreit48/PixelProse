import type { Subpage } from '@/types/navigation';

const GameScripting: Subpage = {
  name: 'Game Scripting',
  subpages: [
    {
      name: 'ECS with Tables',
      path: '/lua/advanced/game-scripting/ecs-with-tables',
    },
    {
      name: 'Time & Game Loop',
      path: '/lua/advanced/game-scripting/time-and-game-loop',
    },
  ],
};

export default GameScripting;
