import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AccelStructures = () => {
  const markdownFilePath = 'Graphics/rayTracing/advanced/implementation/accelStructures';

  return (
    <>
      <PageLayout>
        <PageTitle title="Accel Structures" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AccelStructures;
