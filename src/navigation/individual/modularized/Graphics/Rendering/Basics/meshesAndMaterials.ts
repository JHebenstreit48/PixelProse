import type { Subpage } from '@/types/navigation';

const MeshesAndMaterials: Subpage = {
  name: 'Meshes & Materials',
  subpages: [
    {
      name: 'Vertex Formats',
      path: '/rendering/basics/meshes-and-materials/vertex-formats',
    },
    {
      name: 'Material Parameters',
      path: '/rendering/basics/meshes-and-materials/material-parameters',
    },
  ],
};

export default MeshesAndMaterials;
