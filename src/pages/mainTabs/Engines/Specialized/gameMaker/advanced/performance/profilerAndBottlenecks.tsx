import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ProfilerAndBottlenecks = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/performance/profilerAndBottlenecks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Profiler & Bottlenecks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ProfilerAndBottlenecks;
