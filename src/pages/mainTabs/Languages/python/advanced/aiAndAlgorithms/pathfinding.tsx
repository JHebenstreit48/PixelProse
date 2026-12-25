import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Pathfinding = () => {
  const markdownFilePath = 'Languages/python/advanced/aiAndAlgorithms/pathfinding';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pathfinding Algorithms" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Pathfinding;
