import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ChoicesAndConsequences = () => {
  const markdownFilePath = 'Design/narrative/advanced/branchingAndState/choicesAndConsequences';

  return (
    <>
      <PageLayout>
        <PageTitle title="Choices & Consequences" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ChoicesAndConsequences;
