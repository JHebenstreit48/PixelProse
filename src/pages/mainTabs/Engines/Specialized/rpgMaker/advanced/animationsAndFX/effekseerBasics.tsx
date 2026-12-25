import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EffekseerBasics = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/animationsAndFX/effekseerBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Effekseer Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EffekseerBasics;
