import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RecruitAndScripts = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/playtesting/recruitAndScripts'));
const SurveyTemplates = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/playtesting/surveyTemplates'));
const ObservationChecklists = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/playtesting/observationChecklists'));
const FeedbackToActions = lazy(() => import('@/pages/mainTabs/Design/prototyping/basics/playtesting/feedbackToActions'));

const Playtesting: RouteObject[] = [
  {
    path: '/design/prototyping/basics/playtesting/recruit-and-scripts',
    element: <RecruitAndScripts />,
  },
  {
    path: '/design/prototyping/basics/playtesting/survey-templates',
    element: <SurveyTemplates />,
  },
  {
    path: '/design/prototyping/basics/playtesting/observation-checklists',
    element: <ObservationChecklists />,
  },
  {
    path: '/design/prototyping/basics/playtesting/feedback-to-actions',
    element: <FeedbackToActions />,
  },
];

export default Playtesting;
