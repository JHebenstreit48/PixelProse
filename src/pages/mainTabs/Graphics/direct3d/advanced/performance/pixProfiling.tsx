import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PIXProfiling = () => {
  const markdownFilePath = 'Graphics/direct3d/advanced/performance/pixProfiling';

  return (
    <>
      <PageLayout>
        <PageTitle title="PIX Profiling" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PIXProfiling;
