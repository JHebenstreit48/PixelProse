import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SpecularIBL = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/advanced/ibl/specularIBL';

  return (
    <>
      <PageLayout>
        <PageTitle title="Specular IBL" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SpecularIBL;
