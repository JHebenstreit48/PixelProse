import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ATLBasics = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/atlAndAnimation/atlBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="ATL Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ATLBasics;
