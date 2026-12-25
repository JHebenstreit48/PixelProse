import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Flowcharts = () => {
  const markdownFilePath = 'Design/prototyping/basics/methods/flowcharts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Flowcharts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Flowcharts;
