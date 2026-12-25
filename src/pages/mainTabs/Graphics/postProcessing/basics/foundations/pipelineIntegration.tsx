import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PipelineIntegration = () => {
  const markdownFilePath = 'Graphics/postProcessing/basics/foundations/pipelineIntegration';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pipeline Integration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PipelineIntegration;
