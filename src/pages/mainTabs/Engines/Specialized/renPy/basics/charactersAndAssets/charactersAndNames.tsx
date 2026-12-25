import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CharactersAndNames = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/basics/charactersAndAssets/charactersAndNames';

  return (
    <>
      <PageLayout>
        <PageTitle title="Characters & Names" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CharactersAndNames;
