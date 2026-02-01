
export interface StatsItem {
  label: string;
  value: string;
  trend: string;
  icon: string;
}

export interface NewsArticle {
  id: string;
  source: string;
  headline: string;
  status: 'verified' | 'warning' | 'fake';
  description: string;
}

export interface VerificationResult {
  score: number;
  verdict: string;
  reasoning: string;
  sources: { name: string; link: string; status: 'confirm' | 'deny' }[];
}
