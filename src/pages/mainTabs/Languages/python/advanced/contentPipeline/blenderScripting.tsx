import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BlenderScripting = () => {
  const markdownFilePath = 'Languages/python/advanced/contentPipeline/blenderScripting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Blender Scripting" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BlenderScripting;
