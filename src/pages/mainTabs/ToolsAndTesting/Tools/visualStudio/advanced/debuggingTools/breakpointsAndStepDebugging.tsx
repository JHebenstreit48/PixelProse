import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BreakpointsAndStepDebugging = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/VisualStudio/Advanced/DebuggingTools/BreakpointsAndStepDebugging';

  return (
    <>
      <PageLayout>
        <PageTitle title="Breakpoints & Step Debugging" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BreakpointsAndStepDebugging;
