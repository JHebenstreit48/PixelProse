import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DescriptorHeaps = () => {
  const markdownFilePath = 'Graphics/direct3d/advanced/performance/descriptorHeaps';

  return (
    <>
      <PageLayout>
        <PageTitle title="Descriptor Heaps" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DescriptorHeaps;
