import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CreateStepDraw = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/objectsAndEvents/createStepDraw';

  return (
    <>
      <PageLayout>
        <PageTitle title="Create/Step/Draw" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CreateStepDraw;
