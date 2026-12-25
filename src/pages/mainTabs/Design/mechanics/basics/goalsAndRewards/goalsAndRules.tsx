import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const GoalsAndRules = () => {
  const markdownFilePath = 'Design/mechanics/basics/goalsAndRewards/goalsAndRules';

  return (
    <>
      <PageLayout>
        <PageTitle title="Goals & Rules" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default GoalsAndRules;
