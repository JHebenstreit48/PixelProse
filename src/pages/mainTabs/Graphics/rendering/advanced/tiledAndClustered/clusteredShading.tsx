import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ClusteredShading = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/tiledAndClustered/clusteredShading';

  return (
    <>
      <PageLayout>
        <PageTitle title="Clustered Shading" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ClusteredShading;
