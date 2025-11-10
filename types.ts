
export interface Task {
  task: string;
  owner: string;
  est_days: number;
}

export interface ResourceAsk {
  engineering_days: number;
  budget: number;
  hiring: string;
}

export interface Initiative {
  initiative: string;
  objective: string;
  '30_day': Task[];
  '60_day': Task[];
  '90_day': Task[];
  kpis: string[];
  resource_ask: ResourceAsk;
  confidence: number;
  rationale: string;
}
