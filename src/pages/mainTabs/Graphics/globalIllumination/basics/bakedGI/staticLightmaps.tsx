import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StaticLightmaps = () => {
  const markdownFilePath = 'Graphics/globalIllumination/basics/bakedGI/staticLightmaps';

  return (
    <>
      <PageLayout>
        <PageTitle title="Static Lightmaps" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StaticLightmaps;
