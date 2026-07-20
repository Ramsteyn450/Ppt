export interface ProjectCredentials {
  title: string;
  subtitle: string;
  presentedBy: string;
  team: string;
  date: string;
  tool: string;
}

export type ThemeType = 'royal-blue' | 'clinical-teal' | 'minimalist-slate';

export interface ObjectiveCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface WorkflowStep {
  id: string;
  label: string;
  description: string;
  details: string[];
  icon: string;
}

export interface ZoomCallout {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  x: number; // percentage from left
  y: number; // percentage from top
  description: string;
  chartType: 'line' | 'bar' | 'gauge' | 'text';
}

export interface VisualizationCard {
  id: string;
  title: string;
  type: string;
  description: string;
  insight: string;
  icon: string;
}

export interface KeyInsight {
  id: string;
  title: string;
  value: string;
  label: string;
  recommendation: string;
  icon: string;
  category: string;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  timeframe: string;
  description: string;
  icon: string;
  impact: string;
}
