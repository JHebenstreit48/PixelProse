import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ActorsAndClasses = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/database/actorsAndClasses';

  return (
    <>
      <PageLayout>
        <PageTitle title="Actors & Classes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ActorsAndClasses;
