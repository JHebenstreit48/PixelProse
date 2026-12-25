import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SamplingStrategies = () => {
  const markdownFilePath = 'Graphics/rayTracing/advanced/performance/samplingStrategies';

  return (
    <>
      <PageLayout>
        <PageTitle title="Sampling Strategies" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SamplingStrategies;
