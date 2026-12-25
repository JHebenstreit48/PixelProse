import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BVHUpdates = () => {
  const markdownFilePath = 'Graphics/rayTracing/advanced/performance/bvhUpdates';

  return (
    <>
      <PageLayout>
        <PageTitle title="BVH Updates" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BVHUpdates;
