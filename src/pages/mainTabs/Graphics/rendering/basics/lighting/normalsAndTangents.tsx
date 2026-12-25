import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NormalsAndTangents = () => {
  const markdownFilePath = 'Graphics/rendering/basics/lighting/normalsAndTangents';

  return (
    <>
      <PageLayout>
        <PageTitle title="Normals & Tangents" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NormalsAndTangents;
