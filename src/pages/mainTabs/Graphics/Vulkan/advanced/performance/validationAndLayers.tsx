import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ValidationAndLayers = () => {
  const markdownFilePath = 'Graphics/Vulkan/advanced/performance/validationAndLayers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Validation & Layers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ValidationAndLayers;
