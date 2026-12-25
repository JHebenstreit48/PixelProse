import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Bloom = () => {
  const markdownFilePath = 'Graphics/postProcessing/basics/coreEffects/bloom';

  return (
    <>
      <PageLayout>
        <PageTitle title="Bloom" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Bloom;
