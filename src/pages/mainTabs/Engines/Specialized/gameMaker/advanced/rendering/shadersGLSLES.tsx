import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ShadersGLSLES = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/rendering/shadersGLSLES';

  return (
    <>
      <PageLayout>
        <PageTitle title="Shaders (GLSL ES)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ShadersGLSLES;
