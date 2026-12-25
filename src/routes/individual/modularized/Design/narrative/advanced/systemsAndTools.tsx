import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const QuestGraphs = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/systemsAndTools/questGraphs'));
const ScriptingFormats = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/systemsAndTools/scriptingFormats'));
const Twine = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/systemsAndTools/twine'));
const InkAndYarn = lazy(() => import('@/pages/mainTabs/Design/narrative/advanced/systemsAndTools/inkAndYarn'));

const SystemsAndTools: RouteObject[] = [
  {
    path: '/design/narrative/advanced/systems-and-tools/quest-graphs',
    element: <QuestGraphs />,
  },
  {
    path: '/design/narrative/advanced/systems-and-tools/scripting-formats',
    element: <ScriptingFormats />,
  },
  {
    path: '/design/narrative/advanced/systems-and-tools/twine',
    element: <Twine />,
  },
  {
    path: '/design/narrative/advanced/systems-and-tools/ink-and-yarn',
    element: <InkAndYarn />,
  },
];

export default SystemsAndTools;
