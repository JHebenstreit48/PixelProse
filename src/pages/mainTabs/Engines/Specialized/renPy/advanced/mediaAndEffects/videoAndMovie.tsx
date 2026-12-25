import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VideoAndMovie = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/mediaAndEffects/videoAndMovie';

  return (
    <>
      <PageLayout>
        <PageTitle title="Video & Movie" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VideoAndMovie;
