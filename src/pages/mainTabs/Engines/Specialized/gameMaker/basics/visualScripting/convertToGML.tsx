import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ConvertToGML = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/visualScripting/convertToGML';

  return (
    <>
      <PageLayout>
        <PageTitle title="Convert to GML" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ConvertToGML;
