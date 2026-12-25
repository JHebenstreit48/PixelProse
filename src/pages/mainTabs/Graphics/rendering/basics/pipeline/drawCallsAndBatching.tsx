import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DrawCallsAndBatching = () => {
  const markdownFilePath = 'Graphics/rendering/basics/pipeline/drawCallsAndBatching';

  return (
    <>
      <PageLayout>
        <PageTitle title="Draw Calls & Batching" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DrawCallsAndBatching;
