import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TuningAndTelemetry = () => {
  const markdownFilePath = 'Design/mechanics/advanced/balancing/tuningAndTelemetry';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tuning & Telemetry" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TuningAndTelemetry;
