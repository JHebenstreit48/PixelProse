import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ChoicesAndMenus = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/scriptBasics/choicesAndMenus';

  return (
    <>
      <PageLayout>
        <PageTitle title="Choices & Menus" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ChoicesAndMenus;
