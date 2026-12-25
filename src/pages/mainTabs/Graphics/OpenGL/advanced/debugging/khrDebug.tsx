import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const KHRDebug = () => {
  const markdownFilePath = 'Graphics/OpenGL/advanced/debugging/khrDebug';

  return (
    <>
      <PageLayout>
        <PageTitle title="KHR_debug" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default KHRDebug;
