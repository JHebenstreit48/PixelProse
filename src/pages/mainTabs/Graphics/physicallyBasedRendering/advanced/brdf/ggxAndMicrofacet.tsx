import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const GGXAndMicrofacet = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/advanced/brdf/ggxAndMicrofacet';

  return (
    <>
      <PageLayout>
        <PageTitle title="GGX & Microfacet" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default GGXAndMicrofacet;
