import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HardwareAccel = () => {
  const markdownFilePath = 'Graphics/rayTracing/basics/apisOverview/hardwareAccel';

  return (
    <>
      <PageLayout>
        <PageTitle title="Hardware Accel" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HardwareAccel;
