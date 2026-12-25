import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Telemetry101 = () => {
  const markdownFilePath = 'Design/prototyping/advanced/metrics/telemetry101';

  return (
    <>
      <PageLayout>
        <PageTitle title="Telemetry 101" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Telemetry101;
