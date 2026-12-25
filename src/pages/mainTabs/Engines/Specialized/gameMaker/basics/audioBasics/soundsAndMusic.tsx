import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SoundsAndMusic = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/audioBasics/soundsAndMusic';

  return (
    <>
      <PageLayout>
        <PageTitle title="Sounds & Music" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SoundsAndMusic;
