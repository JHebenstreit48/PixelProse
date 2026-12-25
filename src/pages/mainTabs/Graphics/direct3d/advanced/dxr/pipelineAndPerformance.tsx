import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PipelineAndPerformance = () => {
  const markdownFilePath = 'Graphics/direct3d/advanced/dxr/pipelineAndPerformance';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pipeline & Perf" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PipelineAndPerformance;
