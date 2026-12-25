import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MapsAndEvents = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/performance/mapsAndEvents';

  return (
    <>
      <PageLayout>
        <PageTitle title="Maps & Events" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MapsAndEvents;
