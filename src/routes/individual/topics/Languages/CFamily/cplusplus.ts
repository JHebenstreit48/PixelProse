import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Basics';
import Advanced from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Advanced';
import Tools from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Tools';
import Testing from '@/routes/individual/modularized/Languages/CFamily/CPlusPlus/Testing';

const CPlusPlus: RouteObject[] = [
    ...Basics,
    ...Advanced,
    ...Tools,
    ...Testing,
];

export default CPlusPlus;