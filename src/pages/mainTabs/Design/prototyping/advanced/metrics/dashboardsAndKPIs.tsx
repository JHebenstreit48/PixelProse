import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DashboardsAndKPIs = () => {
  const markdownFilePath = 'Design/prototyping/advanced/metrics/dashboardsAndKPIs';

  return (
    <>
      <PageLayout>
        <PageTitle title="Dashboards & KPIs" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DashboardsAndKPIs;
