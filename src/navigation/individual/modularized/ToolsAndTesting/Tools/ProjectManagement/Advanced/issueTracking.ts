import type { Subpage } from '@/types/navigation';

const IssueTracking: Subpage = {
  name: 'Issue Tracking',
  subpages: [
    {
      name: 'JIRA Workflows',
      path: '/tools-and-testing/tools/project-management/advanced/issue-tracking/jira-workflows',
    },
    {
      name: 'Bug Triage',
      path: '/tools-and-testing/tools/project-management/advanced/issue-tracking/bug-triage',
    },
  ],
};

export default IssueTracking;
