'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Instagram, Linkedin, Github, Mail, FileText, ArrowUpRight } from 'lucide-react';
import ThreeCharacter from './ThreeCharacter';
import ResumeModal from './ResumeModal';
import { portfolioData } from '@/data/portfolio';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [resumeOpen, setResumeOpen] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.hero-reveal',
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            <section
                id="home"
                ref={containerRef}
                className="relative min-h-dvh w-full flex items-center pt-24 pb-14 sm:pt-32 sm:pb-20 overflow-x-clip"
            >
                <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-6xl">
                    <div className="grid md:grid-cols-12 gap-10 lg:gap-12 items-center">
                        <div className="md:col-span-7 space-y-6 text-center md:text-left">
                            {/* Apple-style Subtle Pill Tag */}
                            <div className="hero-reveal inline-flex flex-wrap items-center justify-center md:justify-start gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-medium text-zinc-500 dark:text-zinc-300">
                                <span>Kota, India</span>
                                <span className="opacity-40">&bull;</span>
                                <a
                                    href={portfolioData.profile.organization.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#0071e3] dark:text-[#2997ff] hover:underline"
                                >
                                    WebCrafters
                                </a>
                                <span className="opacity-40">&bull;</span>
                                <span>Executive Plans</span>
                            </div>

                            <h1 className="hero-reveal text-4xl sm:text-5xl lg:text-6xl xl:text-[4.1rem] font-bold leading-[1.05] tracking-tight text-foreground">
                                Web Developer, App Developer &amp; Designer.
                            </h1>

                            <p className="hero-reveal text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto md:mx-0 leading-relaxed">
                                I&apos;m <span className="text-foreground font-medium">Vishesh Nagar</span>, an IMCA (3rd Semester) student at the University of Kota. I craft responsive websites for businesses and cross-platform Flutter mobile apps.
                            </p>

                            {/* Apple-inspired Blur Glass Pill Buttons */}
                            <div className="hero-reveal flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                                <a
                                    href="#projects"
                                    className="apple-primary-btn px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                                >
                                    View Selected Work
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                                <a
                                    href="#contact"
                                    className="glass-btn px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 text-foreground"
                                >
                                    Get in Touch
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setResumeOpen(true)}
                                    className="glass-btn px-5 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 text-foreground cursor-pointer"
                                >
                                    <FileText className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff]" />
                                    Resume
                                </button>
                            </div>

                            <div className="hero-reveal flex justify-center md:justify-start items-center gap-2.5 pt-2">
                                <a
                                    href={portfolioData.profile.socials.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="glass-btn p-2.5 rounded-full text-zinc-600 dark:text-zinc-300 hover:text-foreground"
                                >
                                    <Github className="w-4 h-4" />
                                </a>
                                <a
                                    href={portfolioData.profile.socials.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="glass-btn p-2.5 rounded-full text-zinc-600 dark:text-zinc-300 hover:text-foreground"
                                >
                                    <Linkedin className="w-4 h-4" />
                                </a>
                                <a
                                    href={portfolioData.profile.socials.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="glass-btn p-2.5 rounded-full text-zinc-600 dark:text-zinc-300 hover:text-foreground"
                                >
                                    <Instagram className="w-4 h-4" />
                                </a>
                                <a
                                    href={`mailto:${portfolioData.profile.email}`}
                                    aria-label="Email"
                                    className="glass-btn p-2.5 rounded-full text-zinc-600 dark:text-zinc-300 hover:text-foreground"
                                >
                                    <Mail className="w-4 h-4" />
                                </a>
                            </div>
                        </div>

                        {/* Interactive 3D Stage (Apple-style Frosted Glass Container) */}
                        <div className="md:col-span-5 hero-reveal">
                            <div className="glass-panel rounded-[28px] p-4 sm:p-5">
                                <ThreeCharacter />
                                <div className="pt-2 px-2 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 border-t border-card-border">
                                    <span className="font-medium text-foreground">Interactive 3D</span>
                                    <span>Move cursor or tap</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </>
    );
}
