import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ParticlesAndMotion = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/animationsAndFX/particlesAndMotion';

  return (
    <>
      <PageLayout>
        <PageTitle title="Particles & Motion" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ParticlesAndMotion;
