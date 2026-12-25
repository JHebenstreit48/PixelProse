import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ProbeVolumesOverview = () => {
  const markdownFilePath = 'Graphics/globalIllumination/basics/realTimeOverview/probeVolumesOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Probe Volumes Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ProbeVolumesOverview;
