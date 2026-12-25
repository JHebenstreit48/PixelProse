import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RenderTargets = () => {
  const markdownFilePath = 'Graphics/rendering/basics/framebuffers/renderTargets';

  return (
    <>
      <PageLayout>
        <PageTitle title="Render Targets" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RenderTargets;
