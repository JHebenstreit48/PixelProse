import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const QuestGraphs = () => {
  const markdownFilePath = 'Design/narrative/advanced/systemsAndTools/questGraphs';

  return (
    <>
      <PageLayout>
        <PageTitle title="Quest Graphs" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default QuestGraphs;
