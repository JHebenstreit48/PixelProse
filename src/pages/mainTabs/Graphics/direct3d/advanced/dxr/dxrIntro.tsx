import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DXRIntro = () => {
  const markdownFilePath = 'Graphics/direct3d/advanced/dxr/dxrIntro';

  return (
    <>
      <PageLayout>
        <PageTitle title="DXR Intro" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DXRIntro;
