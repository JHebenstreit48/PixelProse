import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HeuristicsAndChecks = () => {
  const markdownFilePath = 'Design/prototyping/basics/workflow/heuristicsAndChecks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Heuristics & Checks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HeuristicsAndChecks;
