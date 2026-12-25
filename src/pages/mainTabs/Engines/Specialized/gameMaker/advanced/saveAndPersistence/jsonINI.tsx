import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const JSONINI = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/saveAndPersistence/jsonINI';

  return (
    <>
      <PageLayout>
        <PageTitle title="JSON/INI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default JSONINI;
