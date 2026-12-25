import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Engines/Unreal/Testing/Basics';
import Authoring from '@/routes/individual/modularized/Engines/Unreal/Testing/Authoring';
import CIAndReports from '@/routes/individual/modularized/Engines/Unreal/Testing/CIAndReports';

const Testing: RouteObject[] = [
  ...Basics,
  ...Authoring,
  ...CIAndReports,
];

export default Testing;
