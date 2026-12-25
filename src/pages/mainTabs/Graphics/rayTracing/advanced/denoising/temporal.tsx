import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Temporal = () => {
  const markdownFilePath = 'Graphics/rayTracing/advanced/denoising/temporal';

  return (
    <>
      <PageLayout>
        <PageTitle title="Temporal" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Temporal;
