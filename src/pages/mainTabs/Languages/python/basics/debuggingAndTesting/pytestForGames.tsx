import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PytestForGames = () => {
  const markdownFilePath = 'Languages/python/basics/debuggingAndTesting/pytestForGames';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pytest for Games" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PytestForGames;
