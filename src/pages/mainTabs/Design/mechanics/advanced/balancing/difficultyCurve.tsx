import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DifficultyCurve = () => {
  const markdownFilePath = 'Design/mechanics/advanced/balancing/difficultyCurve';

  return (
    <>
      <PageLayout>
        <PageTitle title="Difficulty Curve" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DifficultyCurve;
