import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EventsAndScripts = () => {
  const markdownFilePath = 'Design/Levels/advanced/dynamic/eventsAndScripts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Events & Scripts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EventsAndScripts;
