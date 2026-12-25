import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FilesAndFolders = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/projectSetup/filesAndFolders';

  return (
    <>
      <PageLayout>
        <PageTitle title="Files & Folders" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FilesAndFolders;
