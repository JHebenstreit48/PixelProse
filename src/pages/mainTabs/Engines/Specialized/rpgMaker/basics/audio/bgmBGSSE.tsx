import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BGMBGSSE = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/audio/bgmBGSSE';

  return (
    <>
      <PageLayout>
        <PageTitle title="BGM/BGS/SE" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BGMBGSSE;
