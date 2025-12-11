export interface TechStack {
  name: string;
  category: 'frontend' | 'backend' | 'infrastructure' | 'design';
}

export interface ImpactMetric {
  label: string;
  value: string | number;
}

export interface GrapeNovaProject {
  id: string;
  name: string;
  sector: string;
  description: string;
  techStack: TechStack[];
  impactMetrics: ImpactMetric[];
  ctaText: string;
  ctaHref: string;
  isFlagship?: boolean;
  gradient?: 'cyan' | 'pink' | 'grape';
}
