import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HeapsAndLayouts = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/memoryAndStreaming/heapsAndLayouts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Heaps & Layouts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HeapsAndLayouts;
