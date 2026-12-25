import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SceneBeats = () => {
  const markdownFilePath = 'Design/narrative/basics/structure/sceneBeats';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scene Beats" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SceneBeats;
