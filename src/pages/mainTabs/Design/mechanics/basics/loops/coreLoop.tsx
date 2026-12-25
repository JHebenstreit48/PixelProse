import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CoreLoop = () => {
  const markdownFilePath = 'Design/mechanics/basics/loops/coreLoop';

  return (
    <>
      <PageLayout>
        <PageTitle title="Core Loop" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CoreLoop;
