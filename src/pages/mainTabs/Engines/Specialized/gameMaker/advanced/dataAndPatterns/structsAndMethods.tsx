import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StructsAndMethods = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/dataAndPatterns/structsAndMethods';

  return (
    <>
      <PageLayout>
        <PageTitle title="Structs & Methods" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StructsAndMethods;
