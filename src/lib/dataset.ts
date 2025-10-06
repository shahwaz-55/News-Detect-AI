export type NewsArticle = {
  text: string;
  label: 'REAL' | 'FAKE';
};

export const sampleDataset: NewsArticle[] = [
  {
    text: 'BREAKING: Scientists discover unicorns living in a hidden valley in the Andes. The mythical creatures are said to have magical healing powers.',
    label: 'FAKE',
  },
  {
    text: 'The city council today approved a new budget for the upcoming fiscal year, which includes increased funding for public parks and libraries.',
    label: 'REAL',
  },
  {
    text: 'SHOCKING: The government has been secretly replacing pigeons with surveillance drones, a whistleblower reveals. Your every move is being watched!',
    label: 'FAKE',
  },
  {
    text: 'International report shows a steady decline in global carbon emissions for the third consecutive year, attributed to renewable energy adoption.',
    label: 'REAL',
  },
  {
    text: 'A local bakery won the national pie championship with its signature apple crumble pie, drawing praise from judges and food critics alike.',
    label: 'REAL',
  },
  {
    text: 'You Won\'t Believe What This Celebrity Eats for Breakfast! The secret is a rare Amazonian fruit that reverses aging.',
    label: 'FAKE',
  },
  {
    text: 'Exposed: World leaders are actually lizard people in human suits, claims a new documentary that has gone viral on social media.',
    label: 'FAKE',
  },
  {
    text: 'The national unemployment rate dropped by 0.2% last month, according to the latest figures released by the Bureau of Labor Statistics.',
    label: 'REAL',
  },
];
