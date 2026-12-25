import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScriptsAndFunctions = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/gmlBasics/scriptsAndFunctions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scripts & Functions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScriptsAndFunctions;
