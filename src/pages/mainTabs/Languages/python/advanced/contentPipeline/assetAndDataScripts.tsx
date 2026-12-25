import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AssetAndDataScripts = () => {
  const markdownFilePath = 'Languages/python/advanced/contentPipeline/assetAndDataScripts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Asset & Data Scripts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AssetAndDataScripts;
