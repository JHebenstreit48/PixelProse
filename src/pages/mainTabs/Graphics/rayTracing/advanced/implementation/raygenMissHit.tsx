import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RaygenMissHit = () => {
  const markdownFilePath = 'Graphics/rayTracing/advanced/implementation/raygenMissHit';

  return (
    <>
      <PageLayout>
        <PageTitle title="Raygen/Miss/Hit" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RaygenMissHit;
