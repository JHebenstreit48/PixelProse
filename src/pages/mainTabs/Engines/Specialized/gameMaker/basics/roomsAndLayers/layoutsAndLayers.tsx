import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LayoutsAndLayers = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/roomsAndLayers/layoutsAndLayers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Layouts & Layers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LayoutsAndLayers;
