import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WidgetsAndLayout = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/screenLanguage/widgetsAndLayout';

  return (
    <>
      <PageLayout>
        <PageTitle title="Widgets & Layout" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WidgetsAndLayout;
