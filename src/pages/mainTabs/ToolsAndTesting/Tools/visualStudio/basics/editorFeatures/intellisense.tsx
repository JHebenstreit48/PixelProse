import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IntelliSense = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/VisualStudio/Basics/EditorFeatures/Intellisense';

  return (
    <>
      <PageLayout>
        <PageTitle title="IntelliSense" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IntelliSense;
