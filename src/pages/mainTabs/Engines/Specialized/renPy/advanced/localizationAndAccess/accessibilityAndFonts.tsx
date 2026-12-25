import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AccessibilityAndFonts = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/localizationAndAccess/accessibilityAndFonts';

  return (
    <>
      <PageLayout>
        <PageTitle title="Accessibility & Fonts" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AccessibilityAndFonts;
