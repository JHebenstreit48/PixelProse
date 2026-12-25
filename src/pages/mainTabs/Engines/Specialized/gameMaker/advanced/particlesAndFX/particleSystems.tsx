import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParticleSystems = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/particlesAndFX/particleSystems';

  return (
    <>
      <PageLayout>
        <PageTitle title="Particle Systems" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParticleSystems;
