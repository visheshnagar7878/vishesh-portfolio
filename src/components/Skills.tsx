'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import SpotlightCard from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.skill-category',
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: '.skill-grid',
                        start: 'top 88%',
                        once: true,
                    },
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="skills" ref={containerRef} className="py-20 sm:py-24 text-foreground">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                            Technical Stack
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
                            Skills &amp; Tools
                        </h2>
                    </div>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
                        Cross-platform Flutter mobile engineering, modern web architecture, UI/UX systems, and media production.
                    </p>
                </div>

                <div className="skill-grid grid grid-cols-1 md:grid-cols-3 gap-5">
                    {portfolioData.skills.map((category) => (
                        <SpotlightCard
                            key={category.title}
                            className="skill-category rounded-2xl p-6 sm:p-8"
                        >
                            <p className="text-xs font-medium text-zinc-500 mb-1">
                                {category.badge}
                            </p>
                            <h3 className="text-xl font-bold mb-6">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill.name}
                                        className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-foreground/5 border border-card-border text-zinc-700 dark:text-zinc-300"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </SpotlightCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
