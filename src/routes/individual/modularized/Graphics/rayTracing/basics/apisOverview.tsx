import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DXRVsVulkanRT = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/basics/apisOverview/dxrVsVulkanRT'));
const HardwareAccel = lazy(() => import('@/pages/mainTabs/Graphics/rayTracing/basics/apisOverview/hardwareAccel'));

const ApisOverview: RouteObject[] = [
  {
    path: '/ray-tracing/basics/apis-overview/dxr-vs-vulkan-rt',
    element: <DXRVsVulkanRT />,
  },
  {
    path: '/ray-tracing/basics/apis-overview/hardware-accel',
    element: <HardwareAccel />,
  },
];

export default ApisOverview;
