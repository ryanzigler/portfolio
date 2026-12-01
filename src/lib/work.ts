import { type CollectionEntry, getCollection, getEntry } from 'astro:content';

export type WorkEntry = CollectionEntry<'work'>;

export const getWorkEntries = async () =>
  (await getCollection('work')).toSorted(
    (first, second) => first.data.order - second.data.order,
  );

export const getFeaturedWork = async (id: string) => {
  const entry = await getEntry('work', id);

  if (entry === undefined) {
    throw new Error(`src/content/work/${id}.md is missing`);
  }

  const { highlight } = entry.data;

  if (highlight === undefined) {
    throw new Error(
      `src/content/work/${id}.md needs a highlight to be featured`,
    );
  }

  return { entry, highlight };
};

export const getWorkPath = (entry: WorkEntry) => `/work/${entry.id}`;

export const getWorkTitleTransitionName = (entry: WorkEntry) =>
  `work-title-${entry.id}`;
