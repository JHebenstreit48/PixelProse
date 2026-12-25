import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SSR = () => {
  const markdownFilePath = 'Graphics/postProcessing/advanced/screenSpace/ssr';

  return (
    <>
      <PageLayout>
        <PageTitle title="SSR" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SSR;
