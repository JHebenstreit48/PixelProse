import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PipelineBarriers = () => {
  const markdownFilePath = 'Graphics/Vulkan/advanced/synchronization/pipelineBarriers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pipeline Barriers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PipelineBarriers;
