"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Metric {
  value: string;
  label: string;
}

interface TimelinePhase {
  phase: string;
  title: string;
  description: string;
}

export default function CaseStudySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);

  const sectionInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const metricsInView = useInView(metricsRef, { once: true, margin: "-50px" });
  const timelineInView = useInView(timelineRef, { once: true, margin: "-50px" });

  const metrics: Metric[] = [
    { value: "+68%", label: "User Engagement" },
    { value: "+42%", label: "Conversion Rate" },
    { value: "2.3x", label: "Performance Boost" },
    { value: "99.9%", label: "Uptime" },
  ];

  const timeline: TimelinePhase[] = [
    {
      phase: "Discovery",
      title: "Understanding the Challenge",
      description: "Conducted comprehensive user research and competitive analysis to identify pain points and opportunities.",
    },
    {
      phase: "Strategy",
      title: "Architecting the Solution",
      description: "Designed a scalable, modular architecture with focus on performance and user experience.",
    },
    {
      phase: "Development",
      title: "Building with Precision",
      description: "Implemented cutting-edge technologies with continuous integration and rigorous testing protocols.",
    },
    {
      phase: "Launch",
      title: "Deployment & Optimization",
      description: "Executed phased rollout with real-time monitoring and iterative improvements based on user feedback.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-white via-zinc-50 to-white dark:from-black dark:via-zinc-950 dark:to-black"
    >
      <div className="absolute inset-0 opacity-30">
        <svg
          className="h-full w-full"
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="mesh-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className="text-violet-500/20 dark:text-violet-400/20" stopColor="currentColor" />
              <stop offset="50%" className="text-cyan-500/20 dark:text-cyan-400/20" stopColor="currentColor" />
              <stop offset="100%" className="text-fuchsia-500/20 dark:text-fuchsia-400/20" stopColor="currentColor" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,200 Q300,100 600,200 T1200,200"
            stroke="url(#mesh-gradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={sectionInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M0,350 Q300,450 600,350 T1200,350"
            stroke="url(#mesh-gradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={sectionInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 2, delay: 0.2, ease: "easeInOut" }}
          />
          <motion.path
            d="M0,500 Q300,600 600,500 T1200,500"
            stroke="url(#mesh-gradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={sectionInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 2, delay: 0.4, ease: "easeInOut" }}
          />
          <motion.circle
            cx="300"
            cy="200"
            r="4"
            className="fill-violet-500 dark:fill-violet-400"
            initial={{ scale: 0, opacity: 0 }}
            animate={sectionInView ? { scale: 1, opacity: 0.6 } : {}}
            transition={{ duration: 0.5, delay: 2 }}
          />
          <motion.circle
            cx="600"
            cy="350"
            r="4"
            className="fill-cyan-500 dark:fill-cyan-400"
            initial={{ scale: 0, opacity: 0 }}
            animate={sectionInView ? { scale: 1, opacity: 0.6 } : {}}
            transition={{ duration: 0.5, delay: 2.2 }}
          />
          <motion.circle
            cx="900"
            cy="500"
            r="4"
            className="fill-fuchsia-500 dark:fill-fuchsia-400"
            initial={{ scale: 0, opacity: 0 }}
            animate={sectionInView ? { scale: 1, opacity: 0.6 } : {}}
            transition={{ duration: 0.5, delay: 2.4 }}
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-black dark:text-white sm:text-5xl lg:text-6xl">
            GrapeNova
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Transforming wine discovery through immersive digital experiences
          </p>
        </motion.div>

        <div
          ref={metricsRef}
          className="mb-24 grid grid-cols-2 gap-6 md:grid-cols-4"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={metricsInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/50 p-6 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-900/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative">
                <motion.div
                  initial={{ scale: 1 }}
                  animate={metricsInView ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  className="mb-2 text-3xl font-bold text-black dark:text-white sm:text-4xl"
                >
                  {metric.value}
                </motion.div>
                <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {metric.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="overflow-hidden rounded-3xl border border-zinc-200/50 bg-white/50 p-8 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-900/50 sm:p-10">
              <h3 className="mb-8 text-2xl font-bold text-black dark:text-white">
                Case Study
              </h3>
              <dl className="space-y-8">
                <div>
                  <dt className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    <div className="h-2 w-2 rounded-full bg-violet-600 dark:bg-violet-400" />
                    Challenge
                  </dt>
                  <dd className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                    GrapeNova needed a platform that could showcase their extensive wine collection 
                    while providing an engaging, educational experience for both novice and expert 
                    wine enthusiasts. Their existing solution struggled with performance and lacked 
                    the immersive quality needed to stand out in a competitive market.
                  </dd>
                </div>
                <div>
                  <dt className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    <div className="h-2 w-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
                    Approach
                  </dt>
                  <dd className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                    We architected a progressive web application using Next.js 16 with React 19, 
                    implementing server-side rendering for optimal performance and SEO. The design 
                    system features fluid animations, 3D product visualization, and an AI-powered 
                    recommendation engine that learns from user preferences.
                  </dd>
                </div>
                <div>
                  <dt className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-400">
                    <div className="h-2 w-2 rounded-full bg-fuchsia-600 dark:bg-fuchsia-400" />
                    Outcome
                  </dt>
                  <dd className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                    The new platform delivered exceptional results, with user engagement increasing 
                    by 68% and conversion rates jumping 42% within the first quarter. Page load times 
                    improved by 2.3x, and the platform maintains 99.9% uptime with seamless scaling 
                    during peak traffic periods.
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="overflow-hidden rounded-3xl border border-zinc-200/50 bg-white/50 p-8 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-900/50 sm:p-10"
          >
            <h3 className="mb-8 text-2xl font-bold text-black dark:text-white">
              Project Timeline
            </h3>
            <ol ref={timelineRef} className="relative space-y-8 border-l-2 border-zinc-200 pl-8 dark:border-zinc-800">
              {timeline.map((item, index) => (
                <motion.li
                  key={item.phase}
                  initial={{ opacity: 0, x: -20 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={timelineInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                    className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-violet-500 to-fuchsia-500 dark:border-zinc-900"
                  >
                    <span className="text-xs font-bold text-white">{index + 1}</span>
                  </motion.div>
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                    {item.phase}
                  </div>
                  <h4 className="mb-2 text-lg font-semibold text-black dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
