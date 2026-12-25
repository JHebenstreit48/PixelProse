import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EnvironmentSetup = () => {
  const markdownFilePath = 'Graphics/OpenGL/basics/gettingStarted/environmentSetup';

  return (
    <>
      <PageLayout>
        <PageTitle title="Environment Setup" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EnvironmentSetup;
