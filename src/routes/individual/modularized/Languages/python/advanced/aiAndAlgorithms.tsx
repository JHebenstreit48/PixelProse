import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Pathfinding = lazy(() => import('@/pages/mainTabs/Languages/python/advanced/aiAndAlgorithms/pathfinding'));
const ProceduralGeneration = lazy(() => import('@/pages/mainTabs/Languages/python/advanced/aiAndAlgorithms/proceduralGeneration'));
const NeuralNetworks = lazy(() => import('@/pages/mainTabs/Languages/python/advanced/aiAndAlgorithms/neuralNetworks'));

const AiAndAlgorithms: RouteObject[] = [
  {
    path: '/languages/python/advanced/ai-and-algorithms/pathfinding',
    element: <Pathfinding />,
  },
  {
    path: '/languages/python/advanced/ai-and-algorithms/procedural-generation',
    element: <ProceduralGeneration />,
  },
  {
    path: '/languages/python/advanced/ai-and-algorithms/neural-networks',
    element: <NeuralNetworks />,
  },
];

export default AiAndAlgorithms;
