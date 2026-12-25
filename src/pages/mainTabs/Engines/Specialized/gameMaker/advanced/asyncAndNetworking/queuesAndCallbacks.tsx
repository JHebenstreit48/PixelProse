import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const QueuesAndCallbacks = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/asyncAndNetworking/queuesAndCallbacks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Queues & Callbacks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default QueuesAndCallbacks;
