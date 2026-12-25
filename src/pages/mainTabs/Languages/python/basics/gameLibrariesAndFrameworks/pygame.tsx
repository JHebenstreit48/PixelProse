import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Pygame = () => {
  const markdownFilePath = 'Languages/python/basics/gameLibrariesAndFrameworks/pygame';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pygame" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Pygame;
