import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PaperPrototypes = () => {
  const markdownFilePath = 'Design/prototyping/basics/methods/paperPrototypes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Paper Prototypes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PaperPrototypes;
