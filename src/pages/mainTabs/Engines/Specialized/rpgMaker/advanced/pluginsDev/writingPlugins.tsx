import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WritingPlugins = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/advanced/pluginsDev/writingPlugins';

  return (
    <>
      <PageLayout>
        <PageTitle title="Writing Plugins" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WritingPlugins;
