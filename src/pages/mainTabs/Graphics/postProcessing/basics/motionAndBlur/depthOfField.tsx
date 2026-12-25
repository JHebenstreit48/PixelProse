import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DepthOfField = () => {
  const markdownFilePath = 'Graphics/postProcessing/basics/motionAndBlur/depthOfField';

  return (
    <>
      <PageLayout>
        <PageTitle title="Depth of Field" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DepthOfField;
