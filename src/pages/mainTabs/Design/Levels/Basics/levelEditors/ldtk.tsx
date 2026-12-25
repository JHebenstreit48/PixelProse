import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LDtk = () => {
  const markdownFilePath = 'Design/Levels/Basics/levelEditors/ldtk';

  return (
    <>
      <PageLayout>
        <PageTitle title="LDtk" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LDtk;
