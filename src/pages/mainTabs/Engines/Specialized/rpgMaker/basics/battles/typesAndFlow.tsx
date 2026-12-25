import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TypesAndFlow = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/battles/typesAndFlow';

  return (
    <>
      <PageLayout>
        <PageTitle title="Types & Flow" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TypesAndFlow;
