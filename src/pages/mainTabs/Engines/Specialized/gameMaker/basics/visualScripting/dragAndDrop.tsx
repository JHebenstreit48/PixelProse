import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DragAndDrop = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/visualScripting/dragAndDrop';

  return (
    <>
      <PageLayout>
        <PageTitle title="Drag & Drop" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DragAndDrop;
