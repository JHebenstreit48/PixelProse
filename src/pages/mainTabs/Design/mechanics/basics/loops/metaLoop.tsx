import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MetaLoop = () => {
  const markdownFilePath = 'Design/mechanics/basics/loops/metaLoop';

  return (
    <>
      <PageLayout>
        <PageTitle title="Meta Loop" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MetaLoop;
