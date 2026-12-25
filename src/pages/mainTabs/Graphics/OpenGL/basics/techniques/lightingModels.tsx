import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LightingModels = () => {
  const markdownFilePath = 'Graphics/OpenGL/basics/techniques/lightingModels';

  return (
    <>
      <PageLayout>
        <PageTitle title="Lighting Models" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LightingModels;
