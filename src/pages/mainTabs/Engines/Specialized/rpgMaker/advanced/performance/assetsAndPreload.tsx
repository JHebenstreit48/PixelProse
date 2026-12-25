import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AssetsAndPreload = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/performance/assetsAndPreload';

  return (
    <>
      <PageLayout>
        <PageTitle title="Assets & Preload" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AssetsAndPreload;
