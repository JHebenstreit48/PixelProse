import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RasterVsRay = () => {
  const markdownFilePath = 'Graphics/rayTracing/basics/fundamentals/rasterVsRay';

  return (
    <>
      <PageLayout>
        <PageTitle title="Raster vs Ray" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RasterVsRay;
