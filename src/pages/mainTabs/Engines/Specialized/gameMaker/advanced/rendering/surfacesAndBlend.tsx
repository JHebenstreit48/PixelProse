import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SurfacesAndBlend = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/rendering/surfacesAndBlend';

  return (
    <>
      <PageLayout>
        <PageTitle title="Surfaces & Blend" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SurfacesAndBlend;
