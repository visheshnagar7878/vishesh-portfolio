'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Smartphone, Globe, Layers } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { portfolioData } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
    {
        title: 'Web Development & Design',
        subtitle: 'WebCrafters • Executive Plans',
        icon: Globe,
        description:
            'Designing and engineering fast, SEO-structured, mobile-compatible websites for businesses in Kota and beyond—including Krishna Sheeshmahal, Shree Kalyan Hospital, Aryan Heights, and Bhavya Computer Classes.',
        deliverables: ['Responsive Architecture', 'Local & Technical SEO', 'Performance Optimization'],
        span: 'lg:col-span-7',
    },
    {
        title: 'Mobile App Development',
        subtitle: 'Flutter • Dart • Firebase',
        icon: Smartphone,
        description:
            'Building cross-platform Android and iOS applications with clean state management and responsive interfaces, including Aapno College and Taskify.',
        deliverables: ['Cross-Platform Builds', 'Firebase Auth & Cloud', 'Mobile UI/UX'],
        span: 'lg:col-span-5',
    },
    {
        title: 'UI/UX, Backend & Media',
        subtitle: 'Full-Stack & Content',
        icon: Layers,
        description:
            'Combining Python, C/C++, and SQL databases with Figma UI/UX implementation, video editing, and content editing to deliver complete digital products.',
        deliverables: ['Figma Prototyping', 'SQL & Backend Logic', 'Video & Content Editing'],
        span: 'lg:col-span-12',
    },
];

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.bento-about-card',
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: '.bento-about-grid',
                        start: 'top 88%',
                        once: true,
                    },
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={containerRef} className="py-20 sm:py-24 text-foreground">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                            Capabilities
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
                            What I Do
                        </h2>
                    </div>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
                        Pursuing <span className="text-foreground font-medium">IMCA (3rd Sem)</span> at University of Kota while delivering client websites and apps with{' '}
                        <a
                            href={portfolioData.profile.organization.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-foreground underline underline-offset-4 hover:opacity-75"
                        >
                            WebCrafters
                        </a>{' '}
                        and <span className="text-foreground font-medium">Executive Plans</span>.
                    </p>
                </div>

                <div className="bento-about-grid grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {capabilities.map((cap) => {
                        const Icon = cap.icon;
                        return (
                            <SpotlightCard
                                key={cap.title}
                                className={`bento-about-card ${cap.span} rounded-2xl p-6 sm:p-8 flex flex-col justify-between`}
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-xs font-medium text-zinc-500">
                                            {cap.subtitle}
                                        </span>
                                        <div className="p-2 rounded-lg bg-foreground/5 border border-card-border">
                                            <Icon className="w-4 h-4 text-zinc-400" />
                                        </div>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-bold">{cap.title}</h3>
                                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                        {cap.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-card-border">
                                    {cap.deliverables.map((item) => (
                                        <span
                                            key={item}
                                            className="px-3 py-1 rounded-lg text-xs font-medium bg-foreground/5 text-zinc-600 dark:text-zinc-300 border border-card-border"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </SpotlightCard>
                        );
                    })}
                </div>

                <SpotlightCard className="mt-5 rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                                Project Inquiries
                            </p>
                            <h3 className="text-lg sm:text-xl font-bold mt-1">
                                Looking to launch a website or mobile app?
                            </h3>
                        </div>
                        <a
                            href="#contact"
                            className="apple-primary-btn px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 shrink-0"
                        >
                            Start WhatsApp Inquiry
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </SpotlightCard>
            </div>
        </section>
    );
}
