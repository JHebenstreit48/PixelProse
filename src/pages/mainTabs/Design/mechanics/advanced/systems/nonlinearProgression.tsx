import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NonlinearProgression = () => {
  const markdownFilePath = 'Design/mechanics/advanced/systems/nonlinearProgression';

  return (
    <>
      <PageLayout>
        <PageTitle title="Nonlinear Progression" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NonlinearProgression;
