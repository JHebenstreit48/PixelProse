import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VariablesAndDataTypes = () => {
  const markdownFilePath = 'Languages/Java/Basics/Fundamentals/variablesAndDataTypes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Variables & Data Types" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VariablesAndDataTypes;
