import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VerbsAndInteractions = () => {
  const markdownFilePath = 'Design/mechanics/basics/foundations/verbsAndInteractions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Verbs & Interactions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VerbsAndInteractions;
