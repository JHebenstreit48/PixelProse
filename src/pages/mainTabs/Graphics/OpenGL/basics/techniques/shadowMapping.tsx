import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ShadowMapping = () => {
  const markdownFilePath = 'Graphics/OpenGL/basics/techniques/shadowMapping';

  return (
    <>
      <PageLayout>
        <PageTitle title="Shadow Mapping" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ShadowMapping;
