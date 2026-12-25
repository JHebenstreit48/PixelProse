import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BlenderScripting = lazy(() => import('@/pages/mainTabs/Languages/python/advanced/contentPipeline/blenderScripting'));
const AssetAndDataScripts = lazy(() => import('@/pages/mainTabs/Languages/python/advanced/contentPipeline/assetAndDataScripts'));

const ContentPipeline: RouteObject[] = [
  {
    path: '/languages/python/advanced/content-pipeline/blender-scripting',
    element: <BlenderScripting />,
  },
  {
    path: '/languages/python/advanced/content-pipeline/asset-and-data-scripts',
    element: <AssetAndDataScripts />,
  },
];

export default ContentPipeline;
