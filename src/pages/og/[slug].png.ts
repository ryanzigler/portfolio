import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { HOME_OG_SLUG } from '@/data/og';
import { SITE } from '@/data/site';
import { renderOgImage } from '@/lib/og';
import { getWorkEntries } from '@/lib/work';

export const getStaticPaths = (async () => {
  const entries = await getWorkEntries();

  return [
    {
      params: { slug: HOME_OG_SLUG },
      props: { detail: SITE.statement, eyebrow: SITE.role, title: SITE.name },
    },
    ...entries.map(({ data, id }) => ({
      params: { slug: id },
      props: {
        detail: data.summary,
        eyebrow: 'Selected work',
        title: data.title,
      },
    })),
  ];
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) => {
  const image = await renderOgImage(props);

  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/png' },
  });
};
