import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ImportAndFrames = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/spritesAndAnimation/importAndFrames';

  return (
    <>
      <PageLayout>
        <PageTitle title="Import & Frames" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ImportAndFrames;
