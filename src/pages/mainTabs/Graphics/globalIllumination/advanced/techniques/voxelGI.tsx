import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VoxelGI = () => {
  const markdownFilePath = 'Graphics/globalIllumination/advanced/techniques/voxelGI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Voxel GI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VoxelGI;
