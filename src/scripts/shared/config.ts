export const config = {
  // Where the page files live
  pagesRoot: 'src/pages/mainTabs',

  // Folder names that are not the same in every project
  folders: {
    navTopics: 'individual/topics', // inside src/navigation
    topicRoutes: 'individual/topics', // inside src/routes
    tabRoutes: 'sections', // inside src/routes
  },

  // List of finished notes, published by the back end repo
  notesList: 'https://raw.githubusercontent.com/JHebenstreit48/PixelProse-API/main/sitemap.json',

  // Main tab name in the menu -> folder name on disk
  // prettier-ignore
  sectionNameMap: {
    'Languages': 'Languages',
    'Engines': 'Engines',
    'Design': 'Design',
    'Graphics': 'Graphics',
    'Mobile': 'Mobile',
    'Tools & Testing': 'ToolsAndTesting',
  } as Record<string, string>,

  // Topic or group name in the menu -> folder name on disk
  // (only needed when the two do not match)
  groupFolderNameMap: {
    'C++': 'CPlusPlus',
    'C#': 'CSharp',
    'I/O': 'IOBasics',
  } as Record<string, string>,

  // Extra folders to add after a topic. Nothing is needed here now.
  topicFsPrefixMap: {} as Record<string, string[]>,

  // Generic page names get their group added to the page title,
  // for example "Fundamentals - Introduction"
  genericLeafNames: new Set([
    'Introduction',
    'Overview',
    'Basics',
    'Fundamentals',
    'Getting Started',
    'Setup',
  ]),

  // Safety limit (change it for one run with --limit)
  defaultLimit: 10_000,
};