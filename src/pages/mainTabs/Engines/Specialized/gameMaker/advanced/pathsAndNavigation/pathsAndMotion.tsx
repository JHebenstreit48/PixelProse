import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PathsAndMotion = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/pathsAndNavigation/pathsAndMotion';

  return (
    <>
      <PageLayout>
        <PageTitle title="Paths & Motion" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PathsAndMotion;
