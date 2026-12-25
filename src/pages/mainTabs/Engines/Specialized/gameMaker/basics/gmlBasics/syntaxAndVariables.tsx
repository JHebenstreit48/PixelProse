import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SyntaxAndVariables = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/gmlBasics/syntaxAndVariables';

  return (
    <>
      <PageLayout>
        <PageTitle title="Syntax & Variables" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SyntaxAndVariables;
