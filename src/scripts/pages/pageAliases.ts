const java = 'Languages/Java';
const javaUrl = '/languages/java';

/**
 * Menu links whose page already exists under a different name.
 * Without this, a second copy of the page would be created.
 *
 * URL in the menu -> page file inside src/pages/mainTabs
 */
export const pageAliases: Record<string, string> = {
  [`${javaUrl}/basics/exceptions/exception-handling`]: `${java}/Basics/Exceptions/ExceptionsBasics.tsx`,
  [`${javaUrl}/advanced/performance/object-pools-and-value-classes`]: `${java}/Advanced/Performance/ObjectPoolsAndStructs.tsx`,
};