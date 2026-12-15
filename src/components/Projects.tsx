'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Smartphone, Globe, ArrowUpRight, Monitor, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import SpotlightCard from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Client Website', 'Mobile App'] as const;

export default function Projects() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [deviceMode, setDeviceMode] = useState<'mobile' | 'desktop'>('desktop');

    const filteredProjects =
        activeCategory === 'All'
            ? portfolioData.projects
            : portfolioData.projects.filter((p) => p.category === activeCategory);

    const activeProject = portfolioData.projects[selectedIdx] ?? portfolioData.projects[0];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.project-card',
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: '.projects-grid',
                        start: 'top 88%',
                        once: true,
                    },
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" ref={containerRef} className="py-20 sm:py-24 text-foreground">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                            Selected Work
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
                            Client Websites &amp; Apps
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                                    activeCategory === cat
                                        ? 'apple-primary-btn'
                                        : 'glass-btn text-zinc-500 dark:text-zinc-300 hover:text-foreground'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Interactive Apple-style Device Preview Stage */}
                <div className="glass-panel rounded-[28px] p-5 sm:p-7 mb-10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-card-border">
                        <div className="flex flex-wrap gap-2">
                            {portfolioData.projects.map((proj, idx) => (
                                <button
                                    key={proj.title}
                                    type="button"
                                    onClick={() => setSelectedIdx(idx)}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                                        selectedIdx === idx
                                            ? 'bg-foreground text-background'
                                            : 'bg-foreground/5 text-zinc-500 hover:text-foreground'
                                    }`}
                                >
                                    {proj.title}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-foreground/5 p-1 rounded-full border border-card-border">
                            <button
                                type="button"
                                onClick={() => setDeviceMode('desktop')}
                                aria-label="Desktop Preview"
                                className={`px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                                    deviceMode === 'desktop' ? 'bg-foreground text-background' : 'text-zinc-500'
                                }`}
                            >
                                <Monitor className="w-3.5 h-3.5" />
                                Web
                            </button>
                            <button
                                type="button"
                                onClick={() => setDeviceMode('mobile')}
                                aria-label="Mobile Preview"
                                className={`px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                                    deviceMode === 'mobile' ? 'bg-foreground text-background' : 'text-zinc-500'
                                }`}
                            >
                                <Smartphone className="w-3.5 h-3.5" />
                                Mobile
                            </button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`${activeProject.title}-${deviceMode}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="grid lg:grid-cols-12 gap-6 pt-6 items-center"
                        >
                            {/* Interactive Device Mockup */}
                            <div className="lg:col-span-6 flex justify-center">
                                {deviceMode === 'mobile' ? (
                                    <div className="w-60 rounded-[36px] border-[5px] border-zinc-800 dark:border-zinc-700 bg-background p-3 shadow-2xl">
                                        <div className="w-16 h-4 bg-zinc-800 rounded-full mx-auto mb-3" />
                                        <div className="rounded-2xl bg-foreground/5 border border-card-border p-4 space-y-3 min-h-[210px] flex flex-col justify-between">
                                            <div>
                                                <span className="text-[10px] uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff] font-semibold">
                                                    {activeProject.agency ?? activeProject.category}
                                                </span>
                                                <h4 className="text-base font-bold mt-1">{activeProject.title}</h4>
                                                <p className="text-xs text-zinc-500 mt-1.5 line-clamp-3">
                                                    {activeProject.description}
                                                </p>
                                            </div>
                                            <div className="flex flex-wrap gap-1 pt-2">
                                                {activeProject.tech.slice(0, 3).map((t) => (
                                                    <span key={t} className="px-2 py-0.5 rounded-full text-[10px] bg-foreground/10">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-full rounded-2xl border border-card-border bg-background overflow-hidden shadow-xl">
                                        <div className="flex items-center justify-between px-4 py-2.5 bg-foreground/5 border-b border-card-border">
                                            <div className="flex items-center gap-1.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/40" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/40" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/40" />
                                            </div>
                                            <span className="text-[11px] font-mono text-zinc-500 truncate min-w-0 flex-1 text-center px-2">
                                                {activeProject.link ?? 'github.com/Vishesh-Nagar'}
                                            </span>
                                            <span className="text-[10px] text-zinc-500">{activeProject.year ?? '2025'}</span>
                                        </div>
                                        <div className="p-6 space-y-4">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
                                                    {activeProject.agency ?? activeProject.category}
                                                </span>
                                                <span className="text-xs text-zinc-500">Responsive • SEO Ready</span>
                                            </div>
                                            <h4 className="text-2xl font-bold">{activeProject.title}</h4>
                                            <p className="text-sm text-zinc-500 leading-relaxed">
                                                {activeProject.description}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Details & Launch CTA */}
                            <div className="lg:col-span-6 space-y-4">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                                    <span className="font-semibold text-foreground">{activeProject.category}</span>
                                    {activeProject.agency && (
                                        <>
                                            <span>&bull;</span>
                                            <span className="text-[#0071e3] dark:text-[#2997ff] font-medium">
                                                {activeProject.agency}
                                            </span>
                                        </>
                                    )}
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-bold">{activeProject.title}</h3>
                                <ul className="space-y-2">
                                    {activeProject.highlights.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                                            <CheckCircle2 className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap items-center gap-3 pt-2">
                                    {activeProject.link && (
                                        <a
                                            href={activeProject.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="apple-primary-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
                                        >
                                            Launch Live Website
                                            <ArrowUpRight className="w-4 h-4" />
                                        </a>
                                    )}
                                    {activeProject.github && (
                                        <a
                                            href={activeProject.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="glass-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
                                        >
                                            <Github className="w-4 h-4" />
                                            View Repository
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Full Bento Grid */}
                <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredProjects.map((project) => (
                        <SpotlightCard
                            key={project.title}
                            className="project-card rounded-[24px] p-6 sm:p-8 flex flex-col justify-between group"
                        >
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                                        {project.category === 'Mobile App' ? (
                                            <Smartphone className="w-3.5 h-3.5" />
                                        ) : (
                                            <Globe className="w-3.5 h-3.5" />
                                        )}
                                        <span>{project.category}</span>
                                        {project.agency && (
                                            <>
                                                <span>&bull;</span>
                                                <span className="text-foreground font-medium">{project.agency}</span>
                                            </>
                                        )}
                                    </div>
                                    {project.year && (
                                        <span className="text-xs text-zinc-500">{project.year}</span>
                                    )}
                                </div>

                                <h3 className="text-xl sm:text-2xl font-bold mb-3 leading-snug">
                                    {project.link ? (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:opacity-75 transition-opacity inline-flex items-center gap-1.5"
                                        >
                                            {project.title}
                                            <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                        </a>
                                    ) : (
                                        project.title
                                    )}
                                </h3>

                                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mb-5 leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-card-border flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2.5 py-1 bg-foreground/5 border border-card-border rounded-full text-xs text-zinc-600 dark:text-zinc-300"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2">
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="glass-btn px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 text-foreground"
                                        >
                                            Visit Site
                                            <ArrowUpRight className="w-3.5 h-3.5" />
                                        </a>
                                    )}
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${project.title} GitHub`}
                                            className="glass-btn p-2 rounded-full text-foreground"
                                        >
                                            <Github className="w-4 h-4" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </SpotlightCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
