import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MockDataAndFakes = () => {
  const markdownFilePath = 'Design/prototyping/advanced/rapidImpl/mockDataAndFakes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Mock Data & Fakes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MockDataAndFakes;
