import { RouteObject } from 'react-router-dom';

import IOSFundamentals from '@/routes/individual/modularized/Mobile/Platforms/Basics/IOSFundamentals';
import AndroidFundamentals from '@/routes/individual/modularized/Mobile/Platforms/Basics/AndroidFundamentals';
import CoreStoreConcepts from '@/routes/individual/modularized/Mobile/Platforms/Basics/CoreStoreConcepts';

const Basics: RouteObject[] = [
  ...IOSFundamentals,
  ...AndroidFundamentals,
  ...CoreStoreConcepts,
];

export default Basics;
