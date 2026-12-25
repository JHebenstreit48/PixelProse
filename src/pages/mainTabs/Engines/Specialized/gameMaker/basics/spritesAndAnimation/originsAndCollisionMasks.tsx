import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OriginsAndCollisionMasks = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/spritesAndAnimation/originsAndCollisionMasks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Origins & Collision Masks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OriginsAndCollisionMasks;
