import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AlarmsAndState = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/basics/objectsAndEvents/alarmsAndState';

  return (
    <>
      <PageLayout>
        <PageTitle title="Alarms & State" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AlarmsAndState;
