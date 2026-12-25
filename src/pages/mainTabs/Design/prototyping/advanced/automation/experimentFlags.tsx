import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ExperimentFlags = () => {
  const markdownFilePath = 'Design/prototyping/advanced/automation/experimentFlags';

  return (
    <>
      <PageLayout>
        <PageTitle title="Experiment Flags" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ExperimentFlags;
