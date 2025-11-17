// lib/models/learning.ts
export type ContentItem = {
  _id?: string;
  title: string;
  content: string; // markdown or HTML
  level: "beginner" | "intermediate" | "advanced" | string;
  tags?: string[];
  createdAt?: Date;
};

export type InvestmentGoal = {
  _id?: string;
  userId?: string;
  name: string;
  targetAmount: number;
  monthlyContribution?: number;
  riskProfile?: "low" | "moderate" | "high" | string;
  startDate?: Date;
  targetDate?: Date;
  createdAt?: Date;
};

export type LearningProgress = {
  _id?: string;
  userId: string;
  contentId: string;
  completed: boolean;
  score?: number;
  lastAccessed?: Date;
};
