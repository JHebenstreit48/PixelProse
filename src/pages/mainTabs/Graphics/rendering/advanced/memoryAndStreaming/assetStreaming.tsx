import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AssetStreaming = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/memoryAndStreaming/assetStreaming';

  return (
    <>
      <PageLayout>
        <PageTitle title="Asset Streaming" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AssetStreaming;
