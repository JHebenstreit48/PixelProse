import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MotionBlur = () => {
  const markdownFilePath = 'Graphics/postProcessing/basics/motionAndBlur/motionBlur';

  return (
    <>
      <PageLayout>
        <PageTitle title="Motion Blur" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MotionBlur;
