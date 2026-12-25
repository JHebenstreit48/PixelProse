import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VariablesAndIfElse = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/flowControl/variablesAndIfElse';

  return (
    <>
      <PageLayout>
        <PageTitle title="Variables & If/Else" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VariablesAndIfElse;
