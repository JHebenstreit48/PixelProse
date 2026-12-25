import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HDRGrading = () => {
  const markdownFilePath = 'Graphics/postProcessing/advanced/filmic/hdrGrading';

  return (
    <>
      <PageLayout>
        <PageTitle title="HDR Grading" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HDRGrading;
