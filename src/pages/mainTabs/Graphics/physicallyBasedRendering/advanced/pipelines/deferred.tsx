import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Deferred = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/advanced/pipelines/deferred';

  return (
    <>
      <PageLayout>
        <PageTitle title="Deferred" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Deferred;
