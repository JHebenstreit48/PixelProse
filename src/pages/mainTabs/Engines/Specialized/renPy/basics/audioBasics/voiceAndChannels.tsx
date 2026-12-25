import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VoiceAndChannels = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/audioBasics/voiceAndChannels';

  return (
    <>
      <PageLayout>
        <PageTitle title="Voice & Channels" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VoiceAndChannels;
