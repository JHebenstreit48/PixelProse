import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ImagesAndDisplayables = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/charactersAndAssets/imagesAndDisplayables';

  return (
    <>
      <PageLayout>
        <PageTitle title="Images & Displayables" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ImagesAndDisplayables;
