import type { Subpage } from '@/types/navigation';

const MemoryAndUnsafe: Subpage = {
  name: 'Memory & Unsafe',
  subpages: [
    {
      name: 'Unsafe Rust',
      path: '/rust/advanced/memory-and-unsafe/unsafe-rust',
    },
    {
      name: 'Allocators & Arc/Box',
      path: '/rust/advanced/memory-and-unsafe/allocators-and-arc-box',
    },
  ],
};

export default MemoryAndUnsafe;
