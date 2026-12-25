import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PathfindingPatterns = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/pathsAndNavigation/pathfindingPatterns';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pathfinding Patterns" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PathfindingPatterns;
