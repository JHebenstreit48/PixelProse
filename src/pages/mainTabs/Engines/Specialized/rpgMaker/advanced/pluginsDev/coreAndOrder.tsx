import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CoreAndOrder = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/pluginsDev/coreAndOrder';

  return (
    <>
      <PageLayout>
        <PageTitle title="Core & Order" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CoreAndOrder;
