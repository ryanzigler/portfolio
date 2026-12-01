import { reference } from 'astro:content';
import { z } from 'astro/zod';

type DurationUnit = (typeof DURATION_UNITS)[number];

const DURATION_UNITS = ['ms', 's'] as const;

const formatDuration = (value: number, unit: DurationUnit) =>
  unit === 'ms' ? `${value.toLocaleString('en-US')}ms` : `${value}s`;

const toSeconds = (value: number, unit: DurationUnit) =>
  unit === 'ms' ? value / 1000 : value;

export const durationMetric = z
  .object({
    after: z.number().nonnegative(),
    before: z.number().nonnegative().optional(),
    label: z.string(),
    term: reference('glossary').optional(),
    unit: z.enum(DURATION_UNITS),
  })
  .transform(({ after, before, label, term, unit }) => ({
    after: formatDuration(after, unit),
    before: before === undefined ? undefined : formatDuration(before, unit),
    label,
    seconds: {
      after: toSeconds(after, unit),
      before: before === undefined ? undefined : toSeconds(before, unit),
    },
    term,
  }));
type DurationMetric = z.output<typeof durationMetric>;

export const textMetric = z.object({
  after: z.string(),
  before: z.string().optional(),
  label: z.string(),
  term: reference('glossary').optional(),
});

export const metric = z.union([durationMetric, textMetric]);
export type Metric = z.output<typeof metric>;
export type GlossaryReference = NonNullable<Metric['term']>;

export const isDurationMetric = (item: Metric): item is DurationMetric =>
  'seconds' in item;
