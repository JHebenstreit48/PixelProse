import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CommandLists = () => {
  const markdownFilePath = 'Graphics/direct3d/basics/commandsAndSync/commandLists';

  return (
    <>
      <PageLayout>
        <PageTitle title="Command Lists" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CommandLists;
