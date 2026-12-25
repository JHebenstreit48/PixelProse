import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ComputeShaders = () => {
  const markdownFilePath = 'Graphics/direct3d/advanced/computeAndTessellation/computeShaders';

  return (
    <>
      <PageLayout>
        <PageTitle title="Compute Shaders" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ComputeShaders;
