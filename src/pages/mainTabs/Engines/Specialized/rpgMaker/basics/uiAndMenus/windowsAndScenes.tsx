import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WindowsAndScenes = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/uiAndMenus/windowsAndScenes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Windows & Scenes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WindowsAndScenes;
