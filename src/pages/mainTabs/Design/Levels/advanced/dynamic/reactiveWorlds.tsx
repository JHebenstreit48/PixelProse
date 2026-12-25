import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ReactiveWorlds = () => {
  const markdownFilePath = 'Design/Levels/advanced/dynamic/reactiveWorlds';

  return (
    <>
      <PageLayout>
        <PageTitle title="Reactive Worlds" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ReactiveWorlds;
