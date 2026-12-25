import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SSAO = () => {
  const markdownFilePath = 'Graphics/postProcessing/advanced/screenSpace/ssao';

  return (
    <>
      <PageLayout>
        <PageTitle title="SSAO" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SSAO;
