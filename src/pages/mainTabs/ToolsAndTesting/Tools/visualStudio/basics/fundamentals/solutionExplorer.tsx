import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SolutionExplorer = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/VisualStudio/Basics/Fundamentals/SolutionExplorer';

  return (
    <>
      <PageLayout>
        <PageTitle title="Solution Explorer" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SolutionExplorer;
