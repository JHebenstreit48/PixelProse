import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TriggersAndPages = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/events/triggersAndPages';

  return (
    <>
      <PageLayout>
        <PageTitle title="Triggers & Pages" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TriggersAndPages;
