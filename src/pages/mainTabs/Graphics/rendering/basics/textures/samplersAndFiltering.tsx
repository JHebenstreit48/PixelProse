import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SamplersAndFiltering = () => {
  const markdownFilePath = 'Graphics/rendering/basics/textures/samplersAndFiltering';

  return (
    <>
      <PageLayout>
        <PageTitle title="Samplers & Filtering" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SamplersAndFiltering;
