import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IntegrationTesting = () => {
  const markdownFilePath = 'Languages/python/advanced/testingAndPerformance/integrationTesting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Integration Testing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IntegrationTesting;
