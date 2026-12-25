import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParallaxAndAutoTiles = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/mapsAndTiles/parallaxAndAutoTiles';

  return (
    <>
      <PageLayout>
        <PageTitle title="Parallax & AutoTiles" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParallaxAndAutoTiles;
