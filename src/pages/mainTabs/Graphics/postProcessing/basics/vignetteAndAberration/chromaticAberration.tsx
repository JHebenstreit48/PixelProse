import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ChromaticAberration = () => {
  const markdownFilePath = 'Graphics/postProcessing/basics/vignetteAndAberration/chromaticAberration';

  return (
    <>
      <PageLayout>
        <PageTitle title="Chromatic Aberration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ChromaticAberration;
