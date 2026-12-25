import type { Subpage } from '@/types/navigation';

const BuildAndConfig: Subpage = {
  name: 'Build & Config',
  subpages: [
    {
      name: 'Gradle Kotlin DSL',
      path: '/kotlin/tools/build-and-config/gradle-kotlin-dsl',
    },
    {
      name: 'Multiplatform Plugin',
      path: '/kotlin/tools/build-and-config/multiplatform-plugin',
    },
  ],
};

export default BuildAndConfig;
