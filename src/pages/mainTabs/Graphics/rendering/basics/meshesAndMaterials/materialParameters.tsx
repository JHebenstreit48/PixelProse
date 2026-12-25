import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MaterialParameters = () => {
  const markdownFilePath = 'Graphics/rendering/basics/meshesAndMaterials/materialParameters';

  return (
    <>
      <PageLayout>
        <PageTitle title="Material Parameters" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MaterialParameters;
