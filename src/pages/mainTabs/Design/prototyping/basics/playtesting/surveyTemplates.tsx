import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SurveyTemplates = () => {
  const markdownFilePath = 'Design/prototyping/basics/playtesting/surveyTemplates';

  return (
    <>
      <PageLayout>
        <PageTitle title="Survey Templates" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SurveyTemplates;
