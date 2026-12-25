import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EventTaxonomy = () => {
  const markdownFilePath = 'Design/prototyping/advanced/metrics/eventTaxonomy';

  return (
    <>
      <PageLayout>
        <PageTitle title="Event Taxonomy" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EventTaxonomy;
