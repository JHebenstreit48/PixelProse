import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Installation = () => {
  const markdownFilePath = 'Graphics/OpenGL/basics/gettingStarted/installation';

  return (
    <>
      <PageLayout>
        <PageTitle title="Installation" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Installation;
