import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ShadowsAndCaustics = () => {
  const markdownFilePath = 'Graphics/rayTracing/basics/coreIdeas/shadowsAndCaustics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Shadows & Caustics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ShadowsAndCaustics;
