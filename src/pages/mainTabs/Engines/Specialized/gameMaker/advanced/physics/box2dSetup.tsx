import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Box2DSetup = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/physics/box2dSetup';

  return (
    <>
      <PageLayout>
        <PageTitle title="Box2D Setup" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Box2DSetup;
