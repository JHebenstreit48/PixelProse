import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Batching = () => {
  const markdownFilePath = 'Graphics/OpenGL/advanced/performance/batching';

  return (
    <>
      <PageLayout>
        <PageTitle title="Batching" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Batching;
