import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DigitalPrototypes = () => {
  const markdownFilePath = 'Design/prototyping/basics/methods/digitalPrototypes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Digital Prototypes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DigitalPrototypes;
