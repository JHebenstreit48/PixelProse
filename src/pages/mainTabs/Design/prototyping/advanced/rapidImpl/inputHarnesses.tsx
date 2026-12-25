import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const InputHarnesses = () => {
  const markdownFilePath = 'Design/prototyping/advanced/rapidImpl/inputHarnesses';

  return (
    <>
      <PageLayout>
        <PageTitle title="Input Harnesses" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default InputHarnesses;
