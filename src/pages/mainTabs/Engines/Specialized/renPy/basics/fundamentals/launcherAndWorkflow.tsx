import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LauncherAndWorkflow = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/fundamentals/launcherAndWorkflow';

  return (
    <>
      <PageLayout>
        <PageTitle title="Launcher & Workflow" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LauncherAndWorkflow;
