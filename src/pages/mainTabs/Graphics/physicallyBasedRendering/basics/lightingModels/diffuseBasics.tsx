import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DiffuseBasics = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/lightingModels/diffuseBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Diffuse Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DiffuseBasics;
