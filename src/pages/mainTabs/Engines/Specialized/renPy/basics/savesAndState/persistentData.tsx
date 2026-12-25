import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PersistentData = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/savesAndState/persistentData';

  return (
    <>
      <PageLayout>
        <PageTitle title="Persistent Data" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PersistentData;
