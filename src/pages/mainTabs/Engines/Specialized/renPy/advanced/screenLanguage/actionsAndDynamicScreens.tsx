import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ActionsAndDynamicScreens = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/screenLanguage/actionsAndDynamicScreens';

  return (
    <>
      <PageLayout>
        <PageTitle title="Actions & Dynamic Screens" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ActionsAndDynamicScreens;
