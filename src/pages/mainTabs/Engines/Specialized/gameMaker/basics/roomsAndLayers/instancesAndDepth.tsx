import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const InstancesAndDepth = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/roomsAndLayers/instancesAndDepth';

  return (
    <>
      <PageLayout>
        <PageTitle title="Instances & Depth" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default InstancesAndDepth;
