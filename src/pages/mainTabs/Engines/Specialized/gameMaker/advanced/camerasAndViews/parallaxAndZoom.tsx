import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParallaxAndZoom = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/camerasAndViews/parallaxAndZoom';

  return (
    <>
      <PageLayout>
        <PageTitle title="Parallax & Zoom" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParallaxAndZoom;
