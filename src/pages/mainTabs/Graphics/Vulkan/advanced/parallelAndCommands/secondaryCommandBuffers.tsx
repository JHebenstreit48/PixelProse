import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SecondaryCommandBuffers = () => {
  const markdownFilePath = 'Graphics/Vulkan/advanced/parallelAndCommands/secondaryCommandBuffers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Secondary Cmd Buffers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SecondaryCommandBuffers;
