import type { Subpage } from '@/types/navigation';

import IDEs from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Tools/ides';
import Frameworks from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Tools/frameworks';
import PackageManagement from '@/navigation/individual/modularized/Languages/CFamily/CSharp/Tools/packageManagement';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    IDEs,
    Frameworks,
    PackageManagement,
  ],
};

export default Tools;
