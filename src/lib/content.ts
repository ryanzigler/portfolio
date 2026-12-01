import { getCollection, getEntry } from 'astro:content';

const getPageEntry = async (id: string) => {
  const entry = await getEntry('pages', id);

  if (entry === undefined) {
    throw new Error(`src/content/pages/${id}.md is missing`);
  }

  return entry;
};

export const getSite = async () => {
  const entry = await getEntry('site', 'main');

  if (entry === undefined) {
    throw new Error('src/content/site.yaml has no main entry');
  }

  return entry.data;
};

export const getHomePage = async () => {
  const entry = await getPageEntry('home');

  if (entry.data.layout !== 'home') {
    throw new Error('src/content/pages/home.md must use layout: home');
  }

  return { data: entry.data, entry };
};

export const getNotFoundPage = async () => {
  const entry = await getPageEntry('not-found');

  if (entry.data.layout !== 'not-found') {
    throw new Error(
      'src/content/pages/not-found.md must use layout: not-found',
    );
  }

  return { data: entry.data, entry };
};

export const getGlossaryTerm = async (id: string) => {
  const entry = await getEntry('glossary', id);

  if (entry === undefined) {
    throw new Error(`src/content/glossary.yaml has no ${id} entry`);
  }

  return entry.data;
};

export const getSkillGroups = async () => {
  const groups = await getCollection('skills');

  return groups
    .map(({ data }) => data)
    .toSorted((first, second) => first.order - second.order);
};
