import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScenesAndWindows = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/scripting/scenesAndWindows';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scenes & Windows" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScenesAndWindows;
