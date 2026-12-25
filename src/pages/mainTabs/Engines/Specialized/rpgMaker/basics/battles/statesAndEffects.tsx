import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StatesAndEffects = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/battles/statesAndEffects';

  return (
    <>
      <PageLayout>
        <PageTitle title="States & Effects" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StatesAndEffects;
