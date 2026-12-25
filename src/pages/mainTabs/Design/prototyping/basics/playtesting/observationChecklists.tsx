import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ObservationChecklists = () => {
  const markdownFilePath = 'Design/prototyping/basics/playtesting/observationChecklists';

  return (
    <>
      <PageLayout>
        <PageTitle title="Observation Checklists" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ObservationChecklists;
