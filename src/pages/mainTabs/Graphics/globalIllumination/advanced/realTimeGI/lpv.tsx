import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LPV = () => {
  const markdownFilePath = 'Graphics/globalIllumination/advanced/realTimeGI/lpv';

  return (
    <>
      <PageLayout>
        <PageTitle title="LPV" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LPV;
