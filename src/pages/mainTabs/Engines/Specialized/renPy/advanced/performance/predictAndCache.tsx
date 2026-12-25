import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PredictAndCache = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/performance/predictAndCache';

  return (
    <>
      <PageLayout>
        <PageTitle title="Predict & Cache" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PredictAndCache;
