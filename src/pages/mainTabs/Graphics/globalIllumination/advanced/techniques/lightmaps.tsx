import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Lightmaps = () => {
  const markdownFilePath = 'Graphics/globalIllumination/advanced/techniques/lightmaps';

  return (
    <>
      <PageLayout>
        <PageTitle title="Lightmaps" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Lightmaps;
