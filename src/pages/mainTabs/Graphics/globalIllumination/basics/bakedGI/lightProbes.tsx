import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LightProbes = () => {
  const markdownFilePath = 'Graphics/globalIllumination/basics/bakedGI/lightProbes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Light Probes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LightProbes;
