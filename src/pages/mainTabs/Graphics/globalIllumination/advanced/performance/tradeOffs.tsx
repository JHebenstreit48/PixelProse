import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TradeOffs = () => {
  const markdownFilePath = 'Graphics/globalIllumination/advanced/performance/tradeOffs';

  return (
    <>
      <PageLayout>
        <PageTitle title="Trade-Offs" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TradeOffs;
