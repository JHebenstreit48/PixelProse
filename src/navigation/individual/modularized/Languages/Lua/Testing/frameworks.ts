import type { Subpage } from '@/types/navigation';

const Frameworks: Subpage = {
  name: 'Frameworks',
  subpages: [
    {
      name: 'Busted',
      path: '/lua/testing/frameworks/busted',
    },
    {
      name: 'LuaUnit',
      path: '/lua/testing/frameworks/luaunit',
    },
    {
      name: 'Lunatest',
      path: '/lua/testing/frameworks/lunatest',
    },
    {
      name: 'Testa',
      path: '/lua/testing/frameworks/testa',
    },
  ],
};

export default Frameworks;
