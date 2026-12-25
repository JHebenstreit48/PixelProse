import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MixersAndEffects = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/audioBasics/mixersAndEffects';

  return (
    <>
      <PageLayout>
        <PageTitle title="Mixers & Effects" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MixersAndEffects;
