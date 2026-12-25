import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CommentingShortcuts = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/VisualStudio/Advanced/WorkflowAndShortcuts/CommentingShortcuts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Commenting Shortcuts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CommentingShortcuts;
