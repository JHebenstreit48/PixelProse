import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LightingAndBake = () => {
  const markdownFilePath = 'Design/Levels/advanced/optimization/lightingAndBake';

  return (
    <>
      <PageLayout>
        <PageTitle title="Lighting & Bake" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LightingAndBake;
