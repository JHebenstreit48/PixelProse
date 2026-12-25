import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TranslationsWorkflow = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/localizationAndAccess/translationsWorkflow';

  return (
    <>
      <PageLayout>
        <PageTitle title="Translations Workflow" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TranslationsWorkflow;
