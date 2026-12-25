import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MinigamesAndLoops = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/pythonIntegration/minigamesAndLoops';

  return (
    <>
      <PageLayout>
        <PageTitle title="Minigames & Loops" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MinigamesAndLoops;
