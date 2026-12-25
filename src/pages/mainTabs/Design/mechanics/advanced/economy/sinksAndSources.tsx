import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SinksAndSources = () => {
  const markdownFilePath = 'Design/mechanics/advanced/economy/sinksAndSources';

  return (
    <>
      <PageLayout>
        <PageTitle title="Sinks & Sources" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SinksAndSources;
