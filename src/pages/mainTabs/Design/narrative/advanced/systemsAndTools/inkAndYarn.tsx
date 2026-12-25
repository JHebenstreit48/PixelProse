import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const InkAndYarn = () => {
  const markdownFilePath = 'Design/narrative/advanced/systemsAndTools/inkAndYarn';

  return (
    <>
      <PageLayout>
        <PageTitle title="Ink & Yarn" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default InkAndYarn;
