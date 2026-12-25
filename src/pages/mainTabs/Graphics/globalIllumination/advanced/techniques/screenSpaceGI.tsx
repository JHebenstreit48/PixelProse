import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScreenSpaceGI = () => {
  const markdownFilePath = 'Graphics/globalIllumination/advanced/techniques/screenSpaceGI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Screen Space GI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScreenSpaceGI;
