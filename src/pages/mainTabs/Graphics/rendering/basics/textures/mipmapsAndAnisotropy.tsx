import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MipmapsAndAnisotropy = () => {
  const markdownFilePath = 'Graphics/rendering/basics/textures/mipmapsAndAnisotropy';

  return (
    <>
      <PageLayout>
        <PageTitle title="Mipmaps & Anisotropy" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MipmapsAndAnisotropy;
