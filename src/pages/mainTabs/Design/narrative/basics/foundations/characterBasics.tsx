import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CharacterBasics = () => {
  const markdownFilePath = 'Design/narrative/basics/foundations/characterBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Character Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CharacterBasics;
