import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LinearVsNonlinear = () => {
  const markdownFilePath = 'Design/narrative/basics/structure/linearVsNonlinear';

  return (
    <>
      <PageLayout>
        <PageTitle title="Linear vs Nonlinear" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LinearVsNonlinear;
