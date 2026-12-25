import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const D3D11VsD3D12 = () => {
  const markdownFilePath = 'Graphics/direct3d/basics/fundamentals/d3d11VsD3D12';

  return (
    <>
      <PageLayout>
        <PageTitle title="D3D11 vs D3D12" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default D3D11VsD3D12;
