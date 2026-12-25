import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Localization = () => {
  const markdownFilePath = 'Design/narrative/advanced/production/localization';

  return (
    <>
      <PageLayout>
        <PageTitle title="Localization" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Localization;
