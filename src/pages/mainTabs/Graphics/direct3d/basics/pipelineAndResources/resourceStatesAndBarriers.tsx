import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ResourceStatesAndBarriers = () => {
  const markdownFilePath = 'Graphics/direct3d/basics/pipelineAndResources/resourceStatesAndBarriers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Resource States & Barriers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ResourceStatesAndBarriers;
