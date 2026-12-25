import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ReflectionsAndRefractions = () => {
  const markdownFilePath = 'Graphics/rayTracing/basics/coreIdeas/reflectionsAndRefractions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Reflections & Refractions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ReflectionsAndRefractions;
