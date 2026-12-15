'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import SpotlightCard from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export default function Blog() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [expandedSlug, setExpandedSlug] = useState<string | null>(portfolioData.blogs[0]?.slug ?? null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.blog-card',
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: '.blog-grid',
                        start: 'top 88%',
                        once: true,
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="blog" ref={containerRef} className="py-20 sm:py-24 text-foreground">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                            Journal &amp; Insights
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
                            Articles &amp; Case Notes
                        </h2>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-md text-sm sm:text-base leading-relaxed">
                        Writing by <span className="text-foreground font-medium">Vishesh Nagar</span> — Kota Web Developer, App Developer &amp; Web Designer at{' '}
                        <a
                            href={portfolioData.profile.organization.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-foreground underline underline-offset-4 hover:opacity-75"
                        >
                            WebCrafters
                        </a>{' '}
                        &amp; <span className="text-foreground font-medium">Executive Plans</span>.
                    </p>
                </div>

                <div className="blog-grid space-y-5">
                    {portfolioData.blogs.map((post) => {
                        const isExpanded = expandedSlug === post.slug;
                        return (
                            <SpotlightCard key={post.slug} className="blog-card rounded-2xl p-6 sm:p-8">
                                <article>
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 mb-3">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {post.date}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5" />
                                            {post.readTime}
                                        </span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-bold mb-3 leading-snug">
                                        {post.title}
                                    </h3>

                                    <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-4">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {post.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-1 rounded-md text-xs bg-foreground/5 text-zinc-600 dark:text-zinc-300 border border-card-border"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {isExpanded && (
                                        <div className="mt-4 pt-4 border-t border-card-border space-y-4 text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                                            {post.content.map((paragraph, idx) => (
                                                <p key={idx}>{paragraph}</p>
                                            ))}
                                        </div>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() => setExpandedSlug(isExpanded ? null : post.slug)}
                                        className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:opacity-75 transition-opacity cursor-pointer"
                                    >
                                        {isExpanded ? (
                                            <>
                                                Show Less <ChevronUp className="w-4 h-4" />
                                            </>
                                        ) : (
                                            <>
                                                Read Full Article <ChevronDown className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>
                                </article>
                            </SpotlightCard>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
