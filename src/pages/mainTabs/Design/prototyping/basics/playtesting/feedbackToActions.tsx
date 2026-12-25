import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FeedbackToActions = () => {
  const markdownFilePath = 'Design/prototyping/basics/playtesting/feedbackToActions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Feedback → Actions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FeedbackToActions;
