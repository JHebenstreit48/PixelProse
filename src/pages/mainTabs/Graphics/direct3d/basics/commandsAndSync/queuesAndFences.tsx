import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const QueuesAndFences = () => {
  const markdownFilePath = 'Graphics/direct3d/basics/commandsAndSync/queuesAndFences';

  return (
    <>
      <PageLayout>
        <PageTitle title="Queues & Fences" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default QueuesAndFences;
