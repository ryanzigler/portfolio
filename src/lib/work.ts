import { type CollectionEntry, getCollection } from 'astro:content';

export type WorkEntry = CollectionEntry<'work'>;

export const getWorkEntries = async (): Promise<WorkEntry[]> => {
  const entries = await getCollection('work');

  return entries.toSorted(
    (first, second) => first.data.order - second.data.order,
  );
};

export const getWorkPath = (entry: WorkEntry) => `/work/${entry.id}/`;
