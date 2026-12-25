import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ViewAndProjection = () => {
  const markdownFilePath = 'Graphics/rendering/basics/transformsAndCamera/viewAndProjection';

  return (
    <>
      <PageLayout>
        <PageTitle title="View & Projection" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ViewAndProjection;
