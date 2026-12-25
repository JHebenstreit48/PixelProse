import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ProbeVolumes = () => {
  const markdownFilePath = 'Graphics/globalIllumination/advanced/realTimeGI/probeVolumes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Probe Volumes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ProbeVolumes;
