import { GrapeNovaProject } from './types';

export const portfolioProjects: GrapeNovaProject[] = [
  {
    id: 'aurora-analytics',
    name: 'Aurora Analytics',
    sector: 'Analytics & Intelligence',
    description:
      'Real-time data visualization platform for enterprise analytics with interactive dashboards and predictive modeling.',
    techStack: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'React', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'PostgreSQL', category: 'infrastructure' },
    ],
    impactMetrics: [
      { label: 'Performance Improvement', value: '340%' },
      { label: 'Users Onboarded', value: '2.5K+' },
      { label: 'Data Points/sec', value: '100K+' },
    ],
    ctaText: 'View Project',
    ctaHref: '#aurora-analytics',
    isFlagship: true,
    gradient: 'cyan',
  },
  {
    id: 'nexus-design',
    name: 'Nexus Design System',
    sector: 'Design Systems',
    description:
      'Comprehensive component library and design tokens for unified brand experience across web and mobile platforms.',
    techStack: [
      { name: 'React', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Storybook', category: 'design' },
      { name: 'Tailwind CSS', category: 'frontend' },
    ],
    impactMetrics: [
      { label: 'Components', value: '150+' },
      { label: 'Design Tokens', value: '500+' },
      { label: 'Teams Using', value: '12' },
    ],
    ctaText: 'Explore',
    ctaHref: '#nexus-design',
    isFlagship: true,
    gradient: 'pink',
  },
  {
    id: 'quantum-commerce',
    name: 'Quantum Commerce',
    sector: 'E-Commerce',
    description:
      'Next-generation e-commerce platform with AI-powered recommendations and seamless checkout experience.',
    techStack: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'GraphQL', category: 'backend' },
      { name: 'Stripe API', category: 'backend' },
      { name: 'Elasticsearch', category: 'infrastructure' },
      { name: 'Redis', category: 'infrastructure' },
    ],
    impactMetrics: [
      { label: 'Conversion Rate', value: '+45%' },
      { label: 'Page Load Time', value: '1.2s' },
      { label: 'Monthly Revenue', value: '$2.8M' },
    ],
    ctaText: 'Learn More',
    ctaHref: '#quantum-commerce',
    gradient: 'grape',
  },
  {
    id: 'stellar-api',
    name: 'Stellar API Gateway',
    sector: 'Infrastructure',
    description:
      'Scalable API gateway with advanced rate limiting, request routing, and real-time monitoring capabilities.',
    techStack: [
      { name: 'Go', category: 'backend' },
      { name: 'Kubernetes', category: 'infrastructure' },
      { name: 'Prometheus', category: 'infrastructure' },
      { name: 'gRPC', category: 'backend' },
    ],
    impactMetrics: [
      { label: 'Uptime', value: '99.99%' },
      { label: 'Requests/sec', value: '500K+' },
      { label: 'Latency (p99)', value: '45ms' },
    ],
    ctaText: 'View Specs',
    ctaHref: '#stellar-api',
    gradient: 'cyan',
  },
  {
    id: 'pulse-monitoring',
    name: 'Pulse Monitoring Suite',
    sector: 'DevOps & Monitoring',
    description:
      'Comprehensive monitoring and observability platform for distributed systems with intelligent alerting.',
    techStack: [
      { name: 'React', category: 'frontend' },
      { name: 'Python', category: 'backend' },
      { name: 'InfluxDB', category: 'infrastructure' },
      { name: 'Grafana', category: 'infrastructure' },
    ],
    impactMetrics: [
      { label: 'Metrics Tracked', value: '10M+' },
      { label: 'Alert Accuracy', value: '99.2%' },
      { label: 'Time to Detect', value: '<10s' },
    ],
    ctaText: 'Try Demo',
    ctaHref: '#pulse-monitoring',
    gradient: 'pink',
  },
  {
    id: 'harmony-collab',
    name: 'Harmony Collaboration',
    sector: 'Productivity',
    description:
      'Real-time collaborative workspace with integrated communication, file sharing, and project management.',
    techStack: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'WebSocket', category: 'backend' },
      { name: 'MongoDB', category: 'infrastructure' },
      { name: 'S3 Storage', category: 'infrastructure' },
    ],
    impactMetrics: [
      { label: 'Daily Active Users', value: '50K+' },
      { label: 'Collaboration Speed', value: '+3x' },
      { label: 'File Sync', value: '<100ms' },
    ],
    ctaText: 'Start Free',
    ctaHref: '#harmony-collab',
    gradient: 'grape',
  },
];
