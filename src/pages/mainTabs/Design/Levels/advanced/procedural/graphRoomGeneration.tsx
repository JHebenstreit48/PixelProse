import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const GraphRoomGeneration = () => {
  const markdownFilePath = 'Design/Levels/advanced/procedural/graphRoomGeneration';

  return (
    <>
      <PageLayout>
        <PageTitle title="Graph/Room Gen" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default GraphRoomGeneration;
