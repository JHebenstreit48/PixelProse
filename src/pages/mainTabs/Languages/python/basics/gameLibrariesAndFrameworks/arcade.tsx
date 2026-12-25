import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Arcade = () => {
  const markdownFilePath = 'Languages/python/basics/gameLibrariesAndFrameworks/arcade';

  return (
    <>
      <PageLayout>
        <PageTitle title="Arcade" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Arcade;
