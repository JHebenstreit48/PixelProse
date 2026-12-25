import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Vignetting = () => {
  const markdownFilePath = 'Graphics/postProcessing/basics/vignetteAndAberration/vignetting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Vignetting" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Vignetting;
