import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ItemsAndSkills = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/database/itemsAndSkills';

  return (
    <>
      <PageLayout>
        <PageTitle title="Items & Skills" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ItemsAndSkills;
