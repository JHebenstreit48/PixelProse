import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PathTracing = () => {
  const markdownFilePath = 'Graphics/rayTracing/advanced/hybridAndPath/pathTracing';

  return (
    <>
      <PageLayout>
        <PageTitle title="Path Tracing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PathTracing;
