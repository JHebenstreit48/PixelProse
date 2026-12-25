import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CorePipeline = () => {
  const markdownFilePath = 'Graphics/OpenGL/basics/fundamentals/corePipeline';

  return (
    <>
      <PageLayout>
        <PageTitle title="Core Pipeline" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CorePipeline;
