import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Panda3D = () => {
  const markdownFilePath = 'Languages/python/basics/gameLibrariesAndFrameworks/panda3d';

  return (
    <>
      <PageLayout>
        <PageTitle title="Panda3D" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Panda3D;
