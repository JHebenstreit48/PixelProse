import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ThemeAndOptions = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/guiCustomization/themeAndOptions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Theme & options.rpy" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ThemeAndOptions;
