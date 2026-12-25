import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScriptCalls = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/scripting/scriptCalls';

  return (
    <>
      <PageLayout>
        <PageTitle title="Script Calls" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScriptCalls;
