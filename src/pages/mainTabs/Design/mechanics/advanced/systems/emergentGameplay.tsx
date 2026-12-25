import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EmergentGameplay = () => {
  const markdownFilePath = 'Design/mechanics/advanced/systems/emergentGameplay';

  return (
    <>
      <PageLayout>
        <PageTitle title="Emergent Gameplay" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EmergentGameplay;
