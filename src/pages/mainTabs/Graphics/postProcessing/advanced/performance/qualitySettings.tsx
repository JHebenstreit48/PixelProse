import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const QualitySettings = () => {
  const markdownFilePath = 'Graphics/postProcessing/advanced/performance/qualitySettings';

  return (
    <>
      <PageLayout>
        <PageTitle title="Quality Settings" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default QualitySettings;
