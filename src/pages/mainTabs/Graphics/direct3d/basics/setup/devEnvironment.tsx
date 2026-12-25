import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DevEnvironment = () => {
  const markdownFilePath = 'Graphics/direct3d/basics/setup/devEnvironment';

  return (
    <>
      <PageLayout>
        <PageTitle title="Dev Environment" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DevEnvironment;
