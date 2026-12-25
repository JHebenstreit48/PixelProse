import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FrustumAndOcclusion = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/cullingAndSorting/frustumAndOcclusion';

  return (
    <>
      <PageLayout>
        <PageTitle title="Frustum & Occlusion" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FrustumAndOcclusion;
