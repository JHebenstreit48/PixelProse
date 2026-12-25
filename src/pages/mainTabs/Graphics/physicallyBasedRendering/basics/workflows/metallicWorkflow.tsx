import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MetallicWorkflow = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/workflows/metallicWorkflow';

  return (
    <>
      <PageLayout>
        <PageTitle title="Metallic Workflow" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MetallicWorkflow;
