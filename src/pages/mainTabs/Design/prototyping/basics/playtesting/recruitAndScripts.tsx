import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RecruitAndScripts = () => {
  const markdownFilePath = 'Design/prototyping/basics/playtesting/recruitAndScripts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Recruit & Scripts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RecruitAndScripts;
