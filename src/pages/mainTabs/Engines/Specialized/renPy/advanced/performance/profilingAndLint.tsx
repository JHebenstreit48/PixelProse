import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ProfilingAndLint = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/performance/profilingAndLint';

  return (
    <>
      <PageLayout>
        <PageTitle title="Profiling & Lint" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ProfilingAndLint;
