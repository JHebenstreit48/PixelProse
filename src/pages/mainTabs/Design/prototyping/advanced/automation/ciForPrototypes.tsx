import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CIForPrototypes = () => {
  const markdownFilePath = 'Design/prototyping/advanced/automation/ciForPrototypes';

  return (
    <>
      <PageLayout>
        <PageTitle title="CI for Prototypes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CIForPrototypes;
