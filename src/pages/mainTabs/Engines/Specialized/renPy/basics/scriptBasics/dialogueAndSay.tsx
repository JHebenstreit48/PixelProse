import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DialogueAndSay = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/scriptBasics/dialogueAndSay';

  return (
    <>
      <PageLayout>
        <PageTitle title="Dialogue & Say" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DialogueAndSay;
