export const GRANULARITY = {
  FIFTEEN: 'fifteen',
  FIVE: 'five',
  ANY: 'any',
} as const;

export type Granularity = typeof GRANULARITY[keyof typeof GRANULARITY];

export const GRANULARITY_LABELS: Record<Granularity, string> = {
  [GRANULARITY.FIFTEEN]: 'Quarter hours (0, 15, 30, 45)',
  [GRANULARITY.FIVE]: 'Five minutes (0, 5, 10, ... 55)',
  [GRANULARITY.ANY]: 'Any minute (0-59)',
};

export const GRANULARITY_VALUES: Record<Granularity, number[]> = {
  [GRANULARITY.FIFTEEN]: [0, 15, 30, 45],
  [GRANULARITY.FIVE]: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55],
  [GRANULARITY.ANY]: Array.from({ length: 60 }, (_, i) => i),
};
