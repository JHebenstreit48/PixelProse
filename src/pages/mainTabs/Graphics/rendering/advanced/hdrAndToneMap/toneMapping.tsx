import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ToneMapping = () => {
  const markdownFilePath = 'Graphics/rendering/advanced/hdrAndToneMap/toneMapping';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tone Mapping" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ToneMapping;
