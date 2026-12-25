import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RasterPipeline = () => {
  const markdownFilePath = 'Graphics/direct3d/basics/pipelineAndResources/rasterPipeline';

  return (
    <>
      <PageLayout>
        <PageTitle title="Raster Pipeline" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RasterPipeline;
