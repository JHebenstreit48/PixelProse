import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SpecularBasics = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/lightingModels/specularBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Specular Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SpecularBasics;
