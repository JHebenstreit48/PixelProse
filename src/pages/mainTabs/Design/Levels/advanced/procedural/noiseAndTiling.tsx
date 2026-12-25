import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NoiseAndTiling = () => {
  const markdownFilePath = 'Design/Levels/advanced/procedural/noiseAndTiling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Noise & Tiling" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NoiseAndTiling;
