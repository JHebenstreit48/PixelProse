import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Spatial = () => {
  const markdownFilePath = 'Graphics/rayTracing/advanced/denoising/spatial';

  return (
    <>
      <PageLayout>
        <PageTitle title="Spatial" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Spatial;
