import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SpecularWorkflow = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/workflows/specularWorkflow';

  return (
    <>
      <PageLayout>
        <PageTitle title="Specular Workflow" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SpecularWorkflow;
