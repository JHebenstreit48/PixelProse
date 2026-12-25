import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TransparencySorting = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/cullingAndSorting/transparencySorting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Transparency Sorting" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TransparencySorting;
