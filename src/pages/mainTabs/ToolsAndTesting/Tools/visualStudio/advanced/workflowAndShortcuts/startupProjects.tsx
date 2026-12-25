import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StartupProjects = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/visualStudio/advanced/workflowAndShortcuts/startupProjects';

  return (
    <>
      <PageLayout>
        <PageTitle title="Startup Projects & Multi-Project Solutions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StartupProjects;
