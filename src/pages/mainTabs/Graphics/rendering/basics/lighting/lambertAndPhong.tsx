import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LambertAndPhong = () => {
  const markdownFilePath = 'Graphics/rendering/basics/lighting/lambertAndPhong';

  return (
    <>
      <PageLayout>
        <PageTitle title="Lambert & Phong" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LambertAndPhong;
