import type { Subpage } from '@/types/navigation';

const Ownership: Subpage = {
  name: 'Ownership',
  subpages: [
    {
      name: 'Ownership & Moves',
      path: '/rust/basics/ownership/ownership-and-moves',
    },
    {
      name: 'Borrowing & References',
      path: '/rust/basics/ownership/borrowing-and-references',
    },
  ],
};

export default Ownership;
