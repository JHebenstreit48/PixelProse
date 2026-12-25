import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VertexFormats = () => {
  const markdownFilePath = 'Graphics/rendering/basics/meshesAndMaterials/vertexFormats';

  return (
    <>
      <PageLayout>
        <PageTitle title="Vertex Formats" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VertexFormats;
