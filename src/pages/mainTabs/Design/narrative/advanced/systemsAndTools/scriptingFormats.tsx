import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScriptingFormats = () => {
  const markdownFilePath = 'Design/narrative/advanced/systemsAndTools/scriptingFormats';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scripting Formats" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScriptingFormats;
