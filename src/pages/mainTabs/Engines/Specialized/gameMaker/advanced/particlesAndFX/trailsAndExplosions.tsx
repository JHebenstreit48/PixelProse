import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TrailsAndExplosions = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/particlesAndFX/trailsAndExplosions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Trails & Explosions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TrailsAndExplosions;
