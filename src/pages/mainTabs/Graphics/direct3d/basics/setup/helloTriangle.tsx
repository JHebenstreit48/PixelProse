import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HelloTriangle = () => {
  const markdownFilePath = 'Graphics/direct3d/basics/setup/helloTriangle';

  return (
    <>
      <PageLayout>
        <PageTitle title="Hello Triangle" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HelloTriangle;
