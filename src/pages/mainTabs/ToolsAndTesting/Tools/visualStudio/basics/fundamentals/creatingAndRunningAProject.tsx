import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CreatingAndRunningAProject = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/visualStudio/basics/fundamentals/creatingAndRunningAProject';

  return (
    <>
      <PageLayout>
        <PageTitle title="Creating & Running a Project" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CreatingAndRunningAProject;
