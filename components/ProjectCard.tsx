'use client';

import { motion } from 'framer-motion';
import { GrapeNovaProject } from '@/lib/types';

interface ProjectCardProps {
  project: GrapeNovaProject;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const glowColor =
    project.gradient === 'cyan'
      ? 'rgba(34, 211, 238, 0.5)'
      : project.gradient === 'pink'
        ? 'rgba(244, 114, 182, 0.5)'
        : 'rgba(139, 92, 246, 0.5)';

  const borderGradient =
    project.gradient === 'cyan'
      ? 'from-nova-cyan/50 to-grape-600/50'
      : project.gradient === 'pink'
        ? 'from-nova-pink/50 to-grape-600/50'
        : 'from-grape-500/50 to-nova-cyan/50';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -5 }}
      className="group h-full"
    >
      <motion.div
        className="relative h-full flex flex-col gap-4 p-6 rounded-xl glass-panel transition-all duration-300"
        whileHover={{
          boxShadow: `0 0 30px ${glowColor}`,
        }}
      >
        <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${borderGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

        <div className="relative z-10 flex flex-col gap-4">
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-grape-900/50 border border-grape-700/50 text-xs font-medium text-grape-200 mb-3">
              {project.sector}
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {project.name}
            </h3>
            <p className="text-sm text-foreground/70">{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech.name}
                className="text-xs px-2 py-1 rounded-md bg-grape-800/30 border border-grape-700/30 text-grape-200"
              >
                {tech.name}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2">
            {project.impactMetrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="text-sm font-semibold text-nova-cyan">
                  {metric.value}
                </div>
                <div className="text-xs text-foreground/60">{metric.label}</div>
              </div>
            ))}
          </div>

          <motion.a
            href={project.ctaHref}
            className="mt-auto inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-grape-600 to-grape-500 text-white font-medium text-sm transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-grape-400 focus:ring-offset-2 focus:ring-offset-background"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {project.ctaText}
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
}
