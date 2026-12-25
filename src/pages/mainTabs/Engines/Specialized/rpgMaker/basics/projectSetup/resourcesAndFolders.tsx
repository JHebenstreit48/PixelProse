import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ResourcesAndFolders = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/projectSetup/resourcesAndFolders';

  return (
    <>
      <PageLayout>
        <PageTitle title="Resources & Folders" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ResourcesAndFolders;
