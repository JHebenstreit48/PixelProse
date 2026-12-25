import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StateChanges = () => {
  const markdownFilePath = 'Graphics/OpenGL/advanced/performance/stateChanges';

  return (
    <>
      <PageLayout>
        <PageTitle title="State Changes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StateChanges;
