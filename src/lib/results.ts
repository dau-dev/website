/**
 * Measured results quoted on the site. Every entry is bit-exact against its
 * software golden and is recorded in the benchmark log. Update here, not in
 * page markup, so the home page and the investor overview cannot drift apart.
 */

export interface Result {
  benchmark: string;
  board: string;
  outcome: string;
  detail: string;
}

export const RESULTS: Result[] = [
  {
    benchmark: 'TPC-H query 1, with the table loaded on the card',
    board: 'dpv2',
    outcome: '~4.3× faster with the card added',
    detail:
      'The card adds up price, discount and quantity over six million rows in 36 groups; the CPU combines the groups into the four result rows. Together they took 7.4 ms. The fastest CPU-only version we could write took 32 ms, and the query as usually written took 103 ms.'
  },
  {
    benchmark: 'TPC-H query 18, with the table loaded on the card',
    board: 'dpv2',
    outcome: '~4.1× faster with the card added',
    detail:
      'The card totals the quantity of every order across six million rows and returns the 57 orders above the threshold; the CPU finishes the query. Together they took 9.7 ms. The fastest CPU-only version we could write took 40 ms, and the query as usually written took 94 ms.'
  },
  {
    benchmark: 'TPC-H query 6, with the table loaded on the card',
    board: 'dpv2',
    outcome: '~1.35× faster with the card added',
    detail:
      'With a six-million-row table on the card, the CPU and the card each take part of the rows and finish in 4.0 ms. The fastest CPU-only version we could write took 5.4 ms, and the query as usually written took 8.3 ms. The planner picks the split from measured costs.'
  },
  {
    benchmark: 'TPC-H query 21, with the table loaded on the card',
    board: 'dpv2',
    outcome: '~1.25× faster with the card added',
    detail:
      'The card finds the orders with exactly one late delivery, made by a supplier in one country; the CPU finishes the query. Together they took 11.1 ms. The fastest CPU-only version we could write took 13.9 ms, and the query as usually written took 206 ms. For this run suppliers are stored grouped by country, which the official TPC-H rules do not allow; the CPU-only version used the same table.'
  },
  {
    benchmark: 'A full day of NYSE TAQ trades turned into OHLCV bars',
    board: 'dpv1',
    outcome: '137.4M trades, 2.44M bars',
    detail: 'Every bar matches the CPU Polars result.'
  },
  {
    benchmark: 'Time-series workflow: as-of join, derived features, time bars, rolling statistics',
    board: 'dpv2',
    outcome: '1,024,064 records in 11.5 ms',
    detail: 'All four steps run in one pass, and intermediate results stay on the card.'
  }
];

export type Stage = 'past' | 'current' | 'planned';

export interface Board {
  name: string;
  stage: Stage;
  status: string;
  summary: string;
  specs: { key: string; value: string }[];
}

export const BOARDS: Board[] = [
  {
    name: 'dpv1',
    stage: 'past',
    status: 'First platform',
    summary: 'Thunderbolt device',
    specs: [
      { key: 'Logic', value: '134K LUTs' },
      { key: 'Memory', value: '1 GB DDR3' },
      { key: 'Host link', value: 'PCIe Gen2 x2 over Thunderbolt' }
    ]
  },
  {
    name: 'dpv2',
    stage: 'current',
    status: 'Current platform',
    summary: 'PCIe card',
    specs: [
      { key: 'Logic', value: '204K LUTs' },
      { key: 'Memory', value: '2 GB onboard + 8 GB SODIMM DDR3' },
      { key: 'Host link', value: 'PCIe x8' },
      { key: 'Card cost', value: 'About $700' }
    ]
  },
  {
    name: 'dpv3',
    stage: 'planned',
    status: 'In design',
    summary: 'PCIe card for servers',
    specs: [
      { key: 'Memory', value: 'DDR4, capacity to be set' },
      { key: 'Host link', value: 'PCIe' },
      { key: 'Card to card', value: 'Direct fabric links' }
    ]
  }
];
