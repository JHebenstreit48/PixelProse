import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BuildPlaytestLoop = () => {
  const markdownFilePath = 'Design/prototyping/basics/workflow/buildPlaytestLoop';

  return (
    <>
      <PageLayout>
        <PageTitle title="Build–Playtest Loop" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BuildPlaytestLoop;
