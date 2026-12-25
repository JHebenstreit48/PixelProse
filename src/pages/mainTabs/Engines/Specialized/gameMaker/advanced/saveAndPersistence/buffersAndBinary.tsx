import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BuffersAndBinary = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/saveAndPersistence/buffersAndBinary';

  return (
    <>
      <PageLayout>
        <PageTitle title="Buffers & Binary" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BuffersAndBinary;
