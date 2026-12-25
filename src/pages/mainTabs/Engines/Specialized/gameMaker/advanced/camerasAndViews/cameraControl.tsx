import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CameraControl = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/camerasAndViews/cameraControl';

  return (
    <>
      <PageLayout>
        <PageTitle title="Camera Control" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CameraControl;
