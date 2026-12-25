import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StoryMaps = () => {
  const markdownFilePath = 'Design/narrative/basics/structure/storyMaps';

  return (
    <>
      <PageLayout>
        <PageTitle title="Story Maps" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StoryMaps;
