import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ProfilingForGames = () => {
  const markdownFilePath = 'Languages/python/advanced/testingAndPerformance/profilingForGames';

  return (
    <>
      <PageLayout>
        <PageTitle title="Profiling for Games" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ProfilingForGames;
