import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HTTPAndAsyncEvents = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/asyncAndNetworking/httpAndAsyncEvents';

  return (
    <>
      <PageLayout>
        <PageTitle title="HTTP & Async Events" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HTTPAndAsyncEvents;
