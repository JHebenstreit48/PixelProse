import type { Subpage } from '@/types/navigation';

const Collections: Subpage = {
  name: 'Collections',
  subpages: [
    {
      name: 'Collections Basics',
      path: '/kotlin/basics/collections/collections-basics',
    },
    {
      name: 'Sequences & Lazy',
      path: '/kotlin/basics/collections/sequences-and-lazy',
    },
  ],
};

export default Collections;
