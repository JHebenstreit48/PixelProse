import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SaveAndLoad = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/savesAndState/saveAndLoad';

  return (
    <>
      <PageLayout>
        <PageTitle title="Save/Load" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SaveAndLoad;
