import type { Subpage } from '@/types/navigation';

const CodegenAndSerialization: Subpage = {
  name: 'Codegen & Serialization',
  subpages: [
    {
      name: 'KAPT vs KSP',
      path: '/kotlin/tools/codegen-and-serialization/kapt-vs-ksp',
    },
    {
      name: 'kotlinx.serialization',
      path: '/kotlin/tools/codegen-and-serialization/kotlinx-serialization',
    },
  ],
};

export default CodegenAndSerialization;
