import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ErrorList = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/visualStudio/basics/editorFeatures/errorList';

  return (
    <>
      <PageLayout>
        <PageTitle title="Error List & Error Indicators" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ErrorList;
