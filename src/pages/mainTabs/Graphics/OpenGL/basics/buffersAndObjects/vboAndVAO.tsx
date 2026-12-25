import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VBOAndVAO = () => {
  const markdownFilePath = 'Graphics/OpenGL/basics/buffersAndObjects/vboAndVAO';

  return (
    <>
      <PageLayout>
        <PageTitle title="VBO / VAO" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VBOAndVAO;
