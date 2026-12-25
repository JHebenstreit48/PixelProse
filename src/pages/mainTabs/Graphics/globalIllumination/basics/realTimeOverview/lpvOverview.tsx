import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LPVOverview = () => {
  const markdownFilePath = 'Graphics/globalIllumination/basics/realTimeOverview/lpvOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="LPV Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LPVOverview;
