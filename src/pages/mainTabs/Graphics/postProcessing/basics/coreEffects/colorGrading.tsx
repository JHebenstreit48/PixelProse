import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ColorGrading = () => {
  const markdownFilePath = 'Graphics/postProcessing/basics/coreEffects/colorGrading';

  return (
    <>
      <PageLayout>
        <PageTitle title="Color Grading" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ColorGrading;
