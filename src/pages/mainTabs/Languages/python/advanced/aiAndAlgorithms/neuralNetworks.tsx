import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NeuralNetworks = () => {
  const markdownFilePath = 'Languages/python/advanced/aiAndAlgorithms/neuralNetworks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Neural Networks in Games" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NeuralNetworks;
