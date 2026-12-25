import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StylesAndSkinning = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/guiCustomization/stylesAndSkinning';

  return (
    <>
      <PageLayout>
        <PageTitle title="Styles & Skinning" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StylesAndSkinning;
