import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Tessellation = () => {
  const markdownFilePath = 'Graphics/direct3d/advanced/computeAndTessellation/tessellation';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tessellation" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Tessellation;
