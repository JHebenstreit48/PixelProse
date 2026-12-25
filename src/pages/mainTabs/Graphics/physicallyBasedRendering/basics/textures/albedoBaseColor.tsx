import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AlbedoBaseColor = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/textures/albedoBaseColor';

  return (
    <>
      <PageLayout>
        <PageTitle title="Albedo / Base Color" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AlbedoBaseColor;
