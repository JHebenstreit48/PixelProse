import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FresnelSchlick = () => {
  const markdownFilePath = 'Graphics/physicallyBasedRendering/advanced/brdf/fresnelSchlick';

  return (
    <>
      <PageLayout>
        <PageTitle title="Fresnel (Schlick)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FresnelSchlick;
