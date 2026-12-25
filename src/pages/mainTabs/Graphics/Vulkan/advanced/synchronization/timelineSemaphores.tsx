import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TimelineSemaphores = () => {
  const markdownFilePath = 'Graphics/Vulkan/advanced/synchronization/timelineSemaphores';

  return (
    <>
      <PageLayout>
        <PageTitle title="Timeline Semaphores" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TimelineSemaphores;
