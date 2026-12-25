import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WatchAndAutosWindows = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/visualStudio/advanced/debuggingTools/watchAndAutosWindows';

  return (
    <>
      <PageLayout>
        <PageTitle title="Watch & Autos Windows" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WatchAndAutosWindows;
