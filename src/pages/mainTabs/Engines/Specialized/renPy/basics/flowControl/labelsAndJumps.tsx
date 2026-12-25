import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LabelsAndJumps = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/flowControl/labelsAndJumps';

  return (
    <>
      <PageLayout>
        <PageTitle title="Labels & Jumps" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LabelsAndJumps;
