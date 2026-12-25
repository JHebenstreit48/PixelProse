import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TransformsAndTransitions = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/atlAndAnimation/transformsAndTransitions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Transforms & Transitions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TransformsAndTransitions;
