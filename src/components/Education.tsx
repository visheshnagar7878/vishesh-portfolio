'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award, ExternalLink, X } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import SpotlightCard from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedCert, setSelectedCert] = useState<{ image: string; name: string; pdf?: string } | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.edu-reveal',
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="education" ref={containerRef} className="py-20 sm:py-24 text-foreground relative">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                            Credentials
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
                            Education &amp; Certifications
                        </h2>
                    </div>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
                        Academic foundation in Computer Applications at University of Kota alongside verified technical certifications.
                    </p>
                </div>

                {/* Key Academic Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
                    <SpotlightCard className="edu-reveal rounded-2xl p-6">
                        <div className="text-2xl sm:text-3xl font-bold">3rd Sem</div>
                        <div className="text-xs sm:text-sm text-zinc-500 mt-1">IMCA &bull; University of Kota</div>
                    </SpotlightCard>
                    <SpotlightCard className="edu-reveal rounded-2xl p-6">
                        <div className="text-2xl sm:text-3xl font-bold">98 / 100</div>
                        <div className="text-xs sm:text-sm text-zinc-500 mt-1">Computer Science (12th CBSE)</div>
                    </SpotlightCard>
                    <SpotlightCard className="edu-reveal rounded-2xl p-6">
                        <div className="text-2xl sm:text-3xl font-bold">87%</div>
                        <div className="text-xs sm:text-sm text-zinc-500 mt-1">Senior Secondary Aggregate</div>
                    </SpotlightCard>
                </div>

                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Education Column */}
                    <div className="lg:col-span-5 space-y-4">
                        <h3 className="text-lg font-bold flex items-center gap-2 text-zinc-500 uppercase tracking-wider text-xs">
                            <GraduationCap className="w-4 h-4" />
                            Academic History
                        </h3>
                        {portfolioData.education.map((edu, idx) => (
                            <SpotlightCard key={idx} className="edu-reveal rounded-2xl p-6">
                                <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                                    <h4 className="text-lg font-bold">{edu.degree}</h4>
                                    <span className="text-xs px-2.5 py-1 bg-foreground/5 border border-card-border rounded-lg text-zinc-500">
                                        {edu.year}
                                    </span>
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-300">{edu.institution}</p>
                                {edu.semester && (
                                    <p className="text-xs text-foreground font-medium mt-2">{edu.semester}</p>
                                )}
                                {edu.focus && (
                                    <p className="text-xs text-zinc-500 mt-1">{edu.focus}</p>
                                )}
                                {edu.score && (
                                    <p className="text-xs text-foreground font-medium mt-2">Score: {edu.score}</p>
                                )}
                            </SpotlightCard>
                        ))}
                    </div>

                    {/* Certifications Column */}
                    <div className="lg:col-span-7 space-y-4">
                        <h3 className="text-lg font-bold flex items-center gap-2 text-zinc-500 uppercase tracking-wider text-xs">
                            <Award className="w-4 h-4" />
                            Verified Certifications
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {portfolioData.certifications.map((cert, idx) => (
                                <div
                                    key={idx}
                                    className="edu-reveal group glass-panel rounded-2xl overflow-hidden cursor-pointer hover:border-zinc-400/40 dark:hover:border-zinc-600/70 transition-colors"
                                    onClick={() => setSelectedCert({ image: cert.image, name: cert.name, pdf: cert.pdf })}
                                >
                                    <div className="h-36 w-full overflow-hidden bg-zinc-900 relative">
                                        <img
                                            src={cert.image}
                                            alt={cert.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h4 className="text-sm font-bold line-clamp-1" title={cert.name}>
                                            {cert.name}
                                        </h4>
                                        <div className="flex justify-between items-center mt-1.5 text-xs text-zinc-500">
                                            <span>{cert.issuer}</span>
                                            <span>{cert.date}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedCert && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    onClick={() => setSelectedCert(null)}
                >
                    <div
                        className="relative max-w-4xl max-h-[90vh] w-full bg-background text-foreground rounded-2xl overflow-hidden shadow-2xl border border-card-border"
                        onClick={(e) => e.stopPropagation()}
                        data-lenis-prevent
                    >
                        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                            {selectedCert.pdf && (
                                <a
                                    href={selectedCert.pdf}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-foreground text-background text-xs font-medium rounded-lg"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    PDF
                                </a>
                            )}
                            <button
                                type="button"
                                aria-label="Close Certificate"
                                onClick={() => setSelectedCert(null)}
                                className="p-2 bg-black/70 text-white rounded-full border border-white/15 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-2 bg-black">
                            <img
                                src={selectedCert.image}
                                alt={selectedCert.name}
                                className="w-full h-full object-contain max-h-[78vh] rounded-xl"
                            />
                        </div>
                        <div className="p-4 bg-card border-t border-card-border text-center">
                            <h3 className="text-base sm:text-lg font-bold">{selectedCert.name}</h3>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
