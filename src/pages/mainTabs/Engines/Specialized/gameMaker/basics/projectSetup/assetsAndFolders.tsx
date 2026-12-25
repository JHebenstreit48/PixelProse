import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AssetsAndFolders = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/projectSetup/assetsAndFolders';

  return (
    <>
      <PageLayout>
        <PageTitle title="Assets & Folders" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AssetsAndFolders;
