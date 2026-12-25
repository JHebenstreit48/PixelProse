import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ImportAndLoops = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/audio/importAndLoops';

  return (
    <>
      <PageLayout>
        <PageTitle title="Import & Loops" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ImportAndLoops;
