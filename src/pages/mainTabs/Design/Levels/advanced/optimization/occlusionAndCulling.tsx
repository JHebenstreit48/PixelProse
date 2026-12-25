import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OcclusionAndCulling = () => {
  const markdownFilePath = 'Design/Levels/advanced/optimization/occlusionAndCulling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Occlusion & Culling" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OcclusionAndCulling;
