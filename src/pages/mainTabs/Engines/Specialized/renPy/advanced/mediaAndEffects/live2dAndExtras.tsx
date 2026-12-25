import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Live2DAndExtras = () => {
  const markdownFilePath = 'Engines/Specialized/renPy/advanced/mediaAndEffects/live2dAndExtras';

  return (
    <>
      <PageLayout>
        <PageTitle title="Live2D & Extras" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Live2DAndExtras;
