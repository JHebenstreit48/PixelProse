import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FBOAndPostProcess = () => {
  const markdownFilePath = 'Graphics/OpenGL/basics/buffersAndObjects/fboAndPostProcess';

  return (
    <>
      <PageLayout>
        <PageTitle title="FBO & Post-Process" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FBOAndPostProcess;
