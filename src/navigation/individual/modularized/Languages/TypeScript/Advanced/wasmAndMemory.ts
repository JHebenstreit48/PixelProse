import type { Subpage } from '@/types/navigation';

const WASMAndMemory: Subpage = {
  name: 'WASM & Memory',
  subpages: [
    {
      name: 'WASM Bindings',
      path: '/typescript/game-dev/advanced/wasm-and-memory/wasm-bindings',
    },
    {
      name: 'Memory Views & Types',
      path: '/typescript/game-dev/advanced/wasm-and-memory/memory-views-and-types',
    },
  ],
};

export default WASMAndMemory;
