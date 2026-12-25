import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TilesetsAndRegions = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/mapsAndTiles/tilesetsAndRegions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tilesets & Regions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TilesetsAndRegions;
