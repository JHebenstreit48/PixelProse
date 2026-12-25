import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DepthAndStencil = () => {
  const markdownFilePath = 'Graphics/rendering/basics/framebuffers/depthAndStencil';

  return (
    <>
      <PageLayout>
        <PageTitle title="Depth & Stencil" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DepthAndStencil;
