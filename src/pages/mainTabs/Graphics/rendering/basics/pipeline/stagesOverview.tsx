import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StagesOverview = () => {
  const markdownFilePath = 'Graphics/rendering/basics/pipeline/stagesOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Stages Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StagesOverview;
