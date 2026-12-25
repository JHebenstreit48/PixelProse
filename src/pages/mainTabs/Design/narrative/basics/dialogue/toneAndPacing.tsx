import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ToneAndPacing = () => {
  const markdownFilePath = 'Design/narrative/basics/dialogue/toneAndPacing';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tone & Pacing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ToneAndPacing;
