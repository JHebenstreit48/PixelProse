import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LODAndMips = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/advanced/optimization/lodAndMips';

  return (
    <>
      <PageLayout>
        <PageTitle title="LOD & Mips" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LODAndMips;
