import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VOAndTiming = () => {
  const markdownFilePath = 'Design/narrative/advanced/production/voAndTiming';

  return (
    <>
      <PageLayout>
        <PageTitle title="VO & Timing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VOAndTiming;
