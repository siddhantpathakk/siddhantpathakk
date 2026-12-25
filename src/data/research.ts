/** The research projects in data/projects.ts, split into question, method and outcome. Adds no new facts. */
export interface ResearchNote {
  question: string;
  method: string;
  /** A measured or graded outcome. Omitted where the data records none. */
  result?: string;
  recognition?: string;
}

export const research: Record<string, ResearchNote> = {
  tagon: {
    question: 'Can the time between interactions improve sequential recommendation?',
    method:
      'A temporal graph-attention recommender, compared with 6 baselines (including LightGCN, GRU4Rec and Caser) on 5 datasets: 4 Amazon categories and MovieLens-100K. 5 ablations isolate each design choice.',
    result:
      'Beat the 6 baselines on all 5 datasets, by up to 46% on Recall@20. Final-year project graded A and published in NTU’s research repository.',
  },
  'speech-emotion-recognition': {
    question: 'What emotion does each line of a multi-party dialogue carry?',
    method:
      'A speaker-aware GRU network with matching attention that fuses text and audio, on the MELD dataset.',
  },
  'expected-goals': {
    question: 'What event data must a low-resource football league collect for an expected-goals model?',
    method:
      'Expected-goals models built from 244 Premier League matches, comparing 6 model families across 5 levels of event data.',
    recognition: 'URECA-funded research. NTU President Undergraduate Research Scholar.',
  },
  delphi: {
    question: 'Can the way a story spreads on Twitter reveal misinformation?',
    method:
      'An end-to-end detection pipeline using graph convolutional networks over Twitter propagation patterns.',
    recognition: 'Awarded the “Innovative Use of Natural Language Processing” distinction.',
  },
};
