import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PythonBlocksAndStores = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/pythonIntegration/pythonBlocksAndStores';

  return (
    <>
      <PageLayout>
        <PageTitle title="Python Blocks & Stores" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PythonBlocksAndStores;
