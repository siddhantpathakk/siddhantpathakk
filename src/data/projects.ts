export interface ProjectItem {
  slug: string;
  title: string;
  tags: string[];
  summary: string;
  href?: string;
  year?: number;
}

export const researchSlugs = ['tagon', 'speech-emotion-recognition', 'expected-goals', 'delphi'];

export const projects: ProjectItem[] = [
  {
    slug: 'byline',
    title: 'Byline — A newsroom of AI agents, writing just for you',
    tags: ['Multi-Agent Systems', 'Agentic Tool Use', 'Vertex AI'],
    summary:
      'Built and run solo: a multi-user AI newsletter in which agents ground each issue in 12 live sources. 620+ issues delivered on schedule since April 2026 across 689 unattended runs, with 97.8% of finished runs succeeding. Serverless on Google Cloud.',
    href: 'https://byline.siddhantpathakk.com',
    year: 2026,
  },
  {
    slug: 'clarion',
    title: 'Clarion — Turns a noisy inbox into a to-do list',
    tags: ['Anthropic SDK', 'MCP', 'Next.js'],
    summary:
      'An inbox chief-of-staff that routes tasks across Claude models, answers email questions with citations, writes a daily action digest and acts on items through a custom MCP server. Built by a team of 3 in a 4-hour sprint at Push to Prod 2026, Singapore.',
    href: 'https://pushtoprod-theta.vercel.app',
    year: 2026,
  },
  {
    slug: 'tagon',
    title: 'TAGON — Recommendations that notice when, not just what',
    tags: ['GNN', 'Temporal Attention', 'PyTorch'],
    summary:
      'Designed a temporal graph-attention sequential recommender that learns from the time between interactions, as a final-year project graded A and published in NTU’s research repository. Beat 6 baselines, including LightGCN, GRU4Rec and Caser, on all 5 datasets (4 Amazon categories and MovieLens-100K) by up to 46% on Recall@20, and ran 5 ablations to isolate each design choice.',
    href: 'https://github.com/siddhantpathakk/tagon',
  },
  {
    slug: 'icarus-ai',
    title: 'Icarus AI — Job matches that explain themselves',
    tags: ['LLM', 'Explainability', 'Full-Stack'],
    summary:
      'Explainable job recommendation platform using candidate CVs and LLMs to deliver personalised career suggestions. Earned Third Place at the NTU Deep Learning Week Hackathon.',
    href: 'https://github.com/siddhantpathakk',
  },
  {
    slug: 'speech-emotion-recognition',
    title: 'Speech Emotion Recognition — Hearing the mood behind each line',
    tags: ['MELD', 'Multi-modal', 'Attention'],
    summary:
      'Speaker-aware GRU network with matching attention that fuses text and audio to label the emotion of each line in multi-party dialogue, on the MELD dataset.',
    href: 'https://github.com/siddhantpathakk/EmotionNet',
  },
  {
    slug: 'expected-goals',
    title: 'Expected Goals Model — How good was that chance, really?',
    tags: ['Sports Analytics', 'Ensembles', 'NN'],
    summary:
      'Built expected-goals models from 244 Premier League matches in URECA-funded research, comparing 6 model families across 5 levels of event data to show what a low-resource league must collect. NTU President Undergraduate Research Scholar.',
    href: 'https://github.com/siddhantpathakk/URECA-SG_Football',
  },
  {
    slug: 'openclaw-ec2',
    title: 'openclaw-ec2 — Push a branch, get an AI agent server',
    tags: ['AWS CloudFormation', 'Ansible', 'GitHub Actions OIDC'],
    summary:
      'Solo-built deployment kit that turns any git branch into its own AI agent server on AWS, and deleting the branch tears it all down. Hosts are configured with Ansible over SSM with no SSH and no inbound ports, deploys use keyless GitHub OIDC, and S3 backups restore onto a fresh instance.',
    year: 2026,
  },
  {
    slug: 'frequentmining',
    title: 'FrequentMining — What goes together, at bigger-than-memory scale',
    tags: ['PySpark', 'SON algorithm', 'Big data'],
    summary:
      'Implemented the SON two-pass frequent-itemset algorithm on PySpark in a team of 3, mining MovieLens-20M (10M transactions) and a 5.48 GB Yelp dataset that Apriori could not fit in memory.',
    href: 'https://github.com/siddhantpathakk/FrequentMining',
  },
  {
    slug: 'delphi',
    title: 'Delphi — Spotting fake news by how it spreads',
    tags: ['GCN', 'Word2Vec', 'AWS'],
    summary:
      'End-to-end misinformation detection pipeline using GCNs over Twitter propagation patterns. Awarded the “Innovative Use of Natural Language Processing” distinction.',
    href: 'https://github.com/siddhantpathakk',
  },
];
