import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ResourceCurves = () => {
  const markdownFilePath = 'Design/mechanics/advanced/economy/resourceCurves';

  return (
    <>
      <PageLayout>
        <PageTitle title="Resource Curves" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ResourceCurves;
