import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SDKSetupGAAmplitude = () => {
  const markdownFilePath = 'Design/prototyping/advanced/metrics/sdkSetupGAAmplitude';

  return (
    <>
      <PageLayout>
        <PageTitle title="SDK Setup (GA/Amplitude)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SDKSetupGAAmplitude;
