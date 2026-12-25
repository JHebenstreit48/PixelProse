import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SaveStructureAndSlots = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/dataAndSaves/saveStructureAndSlots';

  return (
    <>
      <PageLayout>
        <PageTitle title="Save Structure & Slots" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SaveStructureAndSlots;
