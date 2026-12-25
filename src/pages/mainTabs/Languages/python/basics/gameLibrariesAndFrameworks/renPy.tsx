import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RenPy = () => {
  const markdownFilePath = 'Languages/python/basics/gameLibrariesAndFrameworks/renPy';

  return (
    <>
      <PageLayout>
        <PageTitle title="Ren'Py" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RenPy;
