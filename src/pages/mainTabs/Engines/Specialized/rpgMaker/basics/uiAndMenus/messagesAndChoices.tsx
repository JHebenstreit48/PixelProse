import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MessagesAndChoices = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/uiAndMenus/messagesAndChoices';

  return (
    <>
      <PageLayout>
        <PageTitle title="Messages & Choices" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MessagesAndChoices;
