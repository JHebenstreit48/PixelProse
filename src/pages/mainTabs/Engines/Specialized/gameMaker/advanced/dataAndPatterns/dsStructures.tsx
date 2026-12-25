import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DsStructures = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/dataAndPatterns/dsStructures';

  return (
    <>
      <PageLayout>
        <PageTitle title="ds_* Structures" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DsStructures;
