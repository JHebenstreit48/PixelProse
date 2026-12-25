import type { Subpage } from '@/types/navigation';

const TransformsAndCamera: Subpage = {
  name: 'Transforms & Camera',
  subpages: [
    {
      name: 'Coordinate Spaces',
      path: '/rendering/basics/transforms-and-camera/coordinate-spaces',
    },
    {
      name: 'View & Projection',
      path: '/rendering/basics/transforms-and-camera/view-and-projection',
    },
  ],
};

export default TransformsAndCamera;
