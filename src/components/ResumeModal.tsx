'use client';

import { X, Printer, Mail, Phone, MapPin, Globe, Building2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

interface ResumeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background text-foreground rounded-2xl sm:rounded-3xl border border-card-border shadow-2xl p-5 sm:p-8"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
            >
                {/* Header Actions */}
                <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-card-border sticky top-0 bg-background/95 backdrop-blur-md z-10">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold">{portfolioData.profile.name}</h2>
                        <p className="text-xs sm:text-sm text-purple-500 font-medium">{portfolioData.profile.role}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                        >
                            <Printer className="w-4 h-4" />
                            <span className="hidden sm:inline">Print / PDF</span>
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close Resume"
                            className="p-2 rounded-xl bg-card border border-card-border hover:border-purple-500/50 transition-colors cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Contact Bar */}
                <div className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-6 bg-card p-4 rounded-2xl border border-card-border">
                    <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-green-500 shrink-0" />
                        <span>{portfolioData.profile.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                        <Mail className="w-4 h-4 text-red-400 shrink-0" />
                        <span className="truncate">{portfolioData.profile.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                        <span>{portfolioData.profile.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-purple-400 shrink-0" />
                        <span>WebCrafters &bull; Executive Plans</span>
                    </div>
                    <div className="flex items-center gap-2 sm:col-span-2">
                        <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                        <a href={portfolioData.profile.website} target="_blank" rel="noopener noreferrer" className="text-purple-500 hover:underline truncate">
                            {portfolioData.profile.website}
                        </a>
                    </div>
                </div>

                {/* Summary */}
                <div className="mb-6">
                    <h3 className="text-base font-bold uppercase tracking-wider text-purple-500 mb-2">About Me</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        Computer Science student pursuing an Integrated Master&apos;s in Computer Applications (IMCA — currently in 3rd Semester) at University of Kota (UOK), with hands-on experience in frontend &amp; backend web development, Flutter mobile app development, UI/UX design, SEO, and video editing. Working with WebCrafters and Executive Plans agency to deliver practical apps and websites for real-world clients.
                    </p>
                </div>

                {/* Education */}
                <div className="mb-6">
                    <h3 className="text-base font-bold uppercase tracking-wider text-purple-500 mb-3">Education</h3>
                    <div className="space-y-3">
                        {portfolioData.education.map((edu, idx) => (
                            <div key={idx} className="p-3.5 rounded-xl bg-card border border-card-border">
                                <div className="flex flex-wrap justify-between gap-2">
                                    <h4 className="font-bold text-sm sm:text-base">{edu.degree}</h4>
                                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-500 font-medium">{edu.year}</span>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">{edu.institution}</p>
                                {edu.semester && <p className="text-xs text-green-500 mt-1 font-medium">{edu.semester}</p>}
                                {edu.score && <p className="text-xs text-green-500 mt-1 font-medium">{edu.score}</p>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Experience & Projects */}
                <div className="mb-6">
                    <h3 className="text-base font-bold uppercase tracking-wider text-purple-500 mb-3">Work Experience &amp; Projects</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {portfolioData.projects.map((proj, idx) => (
                            <div key={idx} className="p-3.5 rounded-xl bg-card border border-card-border">
                                <span className="text-[11px] uppercase tracking-wider text-blue-400 font-semibold">{proj.category}</span>
                                <h4 className="font-bold text-sm mt-0.5">{proj.title}</h4>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Skills & Languages */}
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-card border border-card-border">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-purple-500 mb-2">Core Skills</h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            Flutter / Dart, Firebase, HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Python, C / C++, SQL, UI/UX Implementation, Figma, Video &amp; Content Editing, SEO.
                        </p>
                    </div>
                    <div className="p-4 rounded-xl bg-card border border-card-border">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-purple-500 mb-2">Languages</h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                            {portfolioData.profile.languages.join(' • ')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
