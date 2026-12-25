import type { Subpage } from '@/types/navigation';

const LifetimesAndErrors: Subpage = {
  name: 'Lifetimes & Errors',
  subpages: [
    {
      name: 'Lifetimes (Intro)',
      path: '/rust/basics/lifetimes-and-errors/lifetimes-intro',
    },
    {
      name: 'Result & Error Handling',
      path: '/rust/basics/lifetimes-and-errors/result-and-error-handling',
    },
  ],
};

export default LifetimesAndErrors;
