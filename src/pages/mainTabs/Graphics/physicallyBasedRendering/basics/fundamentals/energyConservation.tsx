import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EnergyConservation = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/fundamentals/energyConservation';

  return (
    <>
      <PageLayout>
        <PageTitle title="Energy Conservation" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EnergyConservation;
