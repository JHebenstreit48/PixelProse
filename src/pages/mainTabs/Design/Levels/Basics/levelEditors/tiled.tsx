import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Tiled = () => {
  const markdownFilePath = 'Design/Levels/Basics/levelEditors/tiled';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tiled" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Tiled;
