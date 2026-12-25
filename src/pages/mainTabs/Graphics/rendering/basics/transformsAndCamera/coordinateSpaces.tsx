import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CoordinateSpaces = () => {
  const markdownFilePath = 'Graphics/rendering/basics/transformsAndCamera/coordinateSpaces';

  return (
    <>
      <PageLayout>
        <PageTitle title="Coordinate Spaces" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CoordinateSpaces;
