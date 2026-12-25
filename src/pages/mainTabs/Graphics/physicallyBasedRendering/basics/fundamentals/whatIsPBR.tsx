import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WhatIsPBR = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/basics/fundamentals/whatIsPBR';

  return (
    <>
      <PageLayout>
        <PageTitle title="What Is PBR" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WhatIsPBR;
