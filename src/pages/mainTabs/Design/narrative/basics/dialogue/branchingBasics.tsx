import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BranchingBasics = () => {
  const markdownFilePath = 'Design/narrative/basics/dialogue/branchingBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Branching Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BranchingBasics;
