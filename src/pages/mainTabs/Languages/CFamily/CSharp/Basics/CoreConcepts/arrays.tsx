import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Arrays = () => {
  const markdownFilePath = 'Languages/CFamily/CSharp/Basics/CoreConcepts/Arrays';

  return (
    <>
      <PageLayout>
        <PageTitle title="Arrays" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Arrays;
