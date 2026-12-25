import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ProceduralGeneration = () => {
  const markdownFilePath = 'Languages/python/advanced/aiAndAlgorithms/proceduralGeneration';

  return (
    <>
      <PageLayout>
        <PageTitle title="Procedural Generation" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ProceduralGeneration;
