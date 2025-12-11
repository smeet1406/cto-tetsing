'use client';

import { motion } from 'framer-motion';
import { GrapeNovaProject } from '@/lib/types';
import { ProjectCard } from './ProjectCard';
import { ProjectCarousel } from './ProjectCarousel';

interface PortfolioSectionProps {
  projects: GrapeNovaProject[];
}

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const flagshipProjects = projects.filter((p) => p.isFlagship);
  const gridProjects = projects.filter((p) => !p.isFlagship);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <section className="w-full py-20 px-6 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: '-100px' }}
        className="mx-auto max-w-7xl"
      >
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Portfolio Showcase
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Showcase of flagship projects and successful implementations across
            various sectors and technologies.
          </p>
        </div>

        {flagshipProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: '-100px' }}
            className="mb-16 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-1 w-8 bg-gradient-to-r from-nova-cyan to-nova-pink rounded-full" />
              <h3 className="text-2xl font-semibold text-foreground">
                Flagship Projects
              </h3>
            </div>
            <ProjectCarousel projects={flagshipProjects} />
          </motion.div>
        )}

        {gridProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-1 w-8 bg-gradient-to-r from-grape-500 to-nova-cyan rounded-full" />
              <h3 className="text-2xl font-semibold text-foreground">
                All Projects
              </h3>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {gridProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
