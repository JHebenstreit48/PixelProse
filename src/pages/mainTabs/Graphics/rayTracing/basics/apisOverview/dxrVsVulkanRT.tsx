import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DXRVsVulkanRT = () => {
  const markdownFilePath = 'Graphics/rayTracing/basics/apisOverview/dxrVsVulkanRT';

  return (
    <>
      <PageLayout>
        <PageTitle title="DXR vs Vulkan RT" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DXRVsVulkanRT;
