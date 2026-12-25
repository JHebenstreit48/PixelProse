import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TextureCompression = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/advanced/optimization/textureCompression';

  return (
    <>
      <PageLayout>
        <PageTitle title="Texture Compression" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TextureCompression;
