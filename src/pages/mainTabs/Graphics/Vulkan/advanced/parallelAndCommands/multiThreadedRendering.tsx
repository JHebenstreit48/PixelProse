import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MultiThreadedRendering = () => {
  const markdownFilePath = 'Graphics/Vulkan/advanced/parallelAndCommands/multiThreadedRendering';

  return (
    <>
      <PageLayout>
        <PageTitle title="Multi-Threaded Rendering" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MultiThreadedRendering;
