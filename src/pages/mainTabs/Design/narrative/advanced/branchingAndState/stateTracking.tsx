import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StateTracking = () => {
  const markdownFilePath = 'Design/narrative/advanced/branchingAndState/stateTracking';

  return (
    <>
      <PageLayout>
        <PageTitle title="State Tracking" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StateTracking;
