import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SwitchesAndVariables = () => {
  const markdownFilePath = 'Engines/Specialized/rpgMaker/basics/events/switchesAndVariables';

  return (
    <>
      <PageLayout>
        <PageTitle title="Switches & Variables" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SwitchesAndVariables;
