import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MicroOptsAndGC = () => {
  const markdownFilePath = 'Engines/Specialized/gameMaker/advanced/performance/microOptsAndGC';

  return (
    <>
      <PageLayout>
        <PageTitle title="Micro-opts & GC" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MicroOptsAndGC;
