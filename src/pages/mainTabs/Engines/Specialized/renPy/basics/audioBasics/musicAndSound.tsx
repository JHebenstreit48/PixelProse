import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MusicAndSound = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/audioBasics/musicAndSound';

  return (
    <>
      <PageLayout>
        <PageTitle title="Music & Sound" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MusicAndSound;
