import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RoughnessAndMetallic = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/textures/roughnessAndMetallic';

  return (
    <>
      <PageLayout>
        <PageTitle title="Roughness & Metallic" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RoughnessAndMetallic;
