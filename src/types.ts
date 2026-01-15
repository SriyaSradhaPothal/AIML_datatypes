
export interface TaskStep {
  id: string;
  title: string;
  description: string;
  codeSnippet: string;
  isCompleted: boolean;
}

export interface Dataset {
  name: string;
  description: string;
  columns: {
    name: string;
    type: 'Numerical' | 'Categorical' | 'Ordinal' | 'Binary';
    description: string;
    sampleValues: any[];
  }[];
  suitability: string;
  targetVariable: string;
}

export interface InterviewQuestion {
  id: number;
  question: string;
  idealAnswer: string;
}

export type View = 'dashboard' | 'guide' | 'datasets' | 'interview' | 'report';
