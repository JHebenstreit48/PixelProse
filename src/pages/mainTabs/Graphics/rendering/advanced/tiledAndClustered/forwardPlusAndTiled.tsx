import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ForwardPlusAndTiled = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/tiledAndClustered/forwardPlusAndTiled';

  return (
    <>
      <PageLayout>
        <PageTitle title="Forward+ / Tiled" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ForwardPlusAndTiled;
