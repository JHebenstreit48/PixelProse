import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const JointsAndForces = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/physics/jointsAndForces';

  return (
    <>
      <PageLayout>
        <PageTitle title="Joints & Forces" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default JointsAndForces;
