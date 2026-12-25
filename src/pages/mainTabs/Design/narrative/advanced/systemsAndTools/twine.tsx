import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Twine = () => {
  const markdownFilePath = 'Design/narrative/advanced/systemsAndTools/twine';

  return (
    <>
      <PageLayout>
        <PageTitle title="Twine" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Twine;
