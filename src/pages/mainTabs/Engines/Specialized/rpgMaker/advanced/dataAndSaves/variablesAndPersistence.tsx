import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VariablesAndPersistence = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/dataAndSaves/variablesAndPersistence';

  return (
    <>
      <PageLayout>
        <PageTitle title="Variables & Persistence" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VariablesAndPersistence;
