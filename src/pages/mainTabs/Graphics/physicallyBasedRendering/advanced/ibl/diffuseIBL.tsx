import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DiffuseIBL = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/advanced/ibl/diffuseIBL';

  return (
    <>
      <PageLayout>
        <PageTitle title="Diffuse IBL" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DiffuseIBL;
