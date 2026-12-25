import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HDRPipeline = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/hdrAndToneMap/hdrPipeline';

  return (
    <>
      <PageLayout>
        <PageTitle title="HDR Pipeline" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HDRPipeline;
