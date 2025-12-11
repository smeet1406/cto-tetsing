'use client';

import { motion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { GrapeNovaProject } from '@/lib/types';

interface ProjectCarouselProps {
  projects: GrapeNovaProject[];
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <motion.div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(124, 58, 237, 0.5) transparent',
          }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-80 snap-center"
            >
              <CarouselCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        {canScrollLeft && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-20 p-2 rounded-full bg-grape-600/80 hover:bg-grape-500 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-grape-400"
            onClick={() => scroll('left')}
            aria-label="Scroll carousel left"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </motion.button>
        )}

        {canScrollRight && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-20 p-2 rounded-full bg-grape-600/80 hover:bg-grape-500 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-grape-400"
            onClick={() => scroll('right')}
            aria-label="Scroll carousel right"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>
        )}
      </div>
    </div>
  );
}

function CarouselCard({ project }: { project: GrapeNovaProject }) {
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
      className="group h-96 relative p-6 rounded-xl glass-panel flex flex-col gap-4 transition-all duration-300 cursor-pointer"
      whileHover={{
        boxShadow: `0 0 40px ${glowColor}`,
        scale: 1.02,
      }}
    >
      <div
        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${borderGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
      />

      <motion.div
        className="relative z-10 flex flex-col gap-4 h-full"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
      >
        <div>
          <div className="inline-block px-3 py-1 rounded-full bg-grape-900/50 border border-grape-700/50 text-xs font-medium text-grape-200 mb-3">
            {project.sector}
          </div>
          <h3 className="text-2xl font-semibold text-foreground">
            {project.name}
          </h3>
        </div>

        <p className="text-sm text-foreground/70 flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech.name}
              className="text-xs px-2 py-1 rounded-md bg-grape-800/30 border border-grape-700/30 text-grape-200"
            >
              {tech.name}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="text-xs px-2 py-1 rounded-md bg-grape-800/30 border border-grape-700/30 text-grape-200">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>

        <motion.a
          href={project.ctaHref}
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-grape-600 to-grape-500 text-white font-medium text-sm transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-grape-400 focus:ring-offset-2 focus:ring-offset-background w-full"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {project.ctaText}
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
