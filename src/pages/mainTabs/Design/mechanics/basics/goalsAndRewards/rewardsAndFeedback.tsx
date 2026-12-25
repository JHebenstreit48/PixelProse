import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RewardsAndFeedback = () => {
  const markdownFilePath = 'Design/mechanics/basics/goalsAndRewards/rewardsAndFeedback';

  return (
    <>
      <PageLayout>
        <PageTitle title="Rewards & Feedback" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RewardsAndFeedback;
