'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    Mail,
    Phone,
    MapPin,
    Instagram,
    Linkedin,
    Github,
    Send,
    MessageCircle,
    CheckCircle2,
    Copy,
    Building2,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import SpotlightCard from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

const serviceOptions = [
    'Website Development',
    'Mobile App Development (Flutter)',
    'Web Design & UI/UX',
    'SEO & Performance Upgrade',
    'Video & Content Editing',
    'Other / General Inquiry',
];

export default function Contact() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        service: serviceOptions[0],
        budget: '',
        message: '',
    });
    const [submittedText, setSubmittedText] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.contact-item',
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: '.contact-grid',
                        start: 'top 88%',
                        once: true,
                    },
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const buildFormattedWhatsAppMessage = () => {
        const lines = [
            '*New Portfolio Inquiry*',
            '',
            `*Name:* ${formData.name.trim()}`,
            `*Phone / Email:* ${formData.contact.trim()}`,
            `*Service Needed:* ${formData.service}`,
            formData.budget.trim() ? `*Budget / Timeline:* ${formData.budget.trim()}` : null,
            '',
            '*Project Details:*',
            formData.message.trim(),
            '',
            '_Sent via Vishesh Nagar Portfolio (Kota Web & App Developer)_',
        ].filter((line): line is string => line !== null);

        return lines.join('\n');
    };

    const handleWhatsAppSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formatted = buildFormattedWhatsAppMessage();
        setSubmittedText(formatted);
        const url = `https://wa.me/${portfolioData.profile.whatsappNumber}?text=${encodeURIComponent(formatted)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    const handleCopy = async () => {
        if (!submittedText) return;
        try {
            await navigator.clipboard.writeText(submittedText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Clipboard may be unavailable in restricted contexts
        }
    };

    return (
        <section id="contact" ref={containerRef} className="py-20 sm:py-24 text-foreground relative overflow-x-clip">
            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                            Contact
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
                            Start a Conversation
                        </h2>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-md text-sm sm:text-base leading-relaxed">
                        Need a website, mobile app, or UI/UX design in Kota or remotely? Fill out the form to send a structured inquiry directly to my WhatsApp.
                    </p>
                </div>

                <div className="contact-grid grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left Column */}
                    <div className="lg:col-span-5 space-y-4">
                        <a
                            href={`https://wa.me/${portfolioData.profile.whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-item glass-panel flex items-center gap-4 p-4 sm:p-5 rounded-2xl hover:border-zinc-400/40 transition-colors"
                        >
                            <div className="p-3 bg-foreground/5 rounded-xl shrink-0">
                                <Phone className="w-5 h-5 text-zinc-400" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-sm font-bold">WhatsApp / Phone</h3>
                                <p className="text-sm text-zinc-500">{portfolioData.profile.phone}</p>
                            </div>
                        </a>

                        <a
                            href={`mailto:${portfolioData.profile.email}`}
                            className="contact-item glass-panel flex items-center gap-4 p-4 sm:p-5 rounded-2xl hover:border-zinc-400/40 transition-colors"
                        >
                            <div className="p-3 bg-foreground/5 rounded-xl shrink-0">
                                <Mail className="w-5 h-5 text-zinc-400" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-sm font-bold">Email</h3>
                                <p className="text-sm text-zinc-500 break-all">{portfolioData.profile.email}</p>
                            </div>
                        </a>

                        <div className="contact-item glass-panel flex items-center gap-4 p-4 sm:p-5 rounded-2xl">
                            <div className="p-3 bg-foreground/5 rounded-xl shrink-0">
                                <MapPin className="w-5 h-5 text-zinc-400" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-sm font-bold">Location</h3>
                                <p className="text-sm text-zinc-500">{portfolioData.profile.location}</p>
                            </div>
                        </div>

                        <div className="contact-item glass-panel flex items-center gap-4 p-4 sm:p-5 rounded-2xl">
                            <div className="p-3 bg-foreground/5 rounded-xl shrink-0">
                                <Building2 className="w-5 h-5 text-zinc-400" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-sm font-bold">Organization &amp; Agency</h3>
                                <p className="text-sm text-zinc-500">
                                    <a
                                        href={portfolioData.profile.organization.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-foreground underline underline-offset-4 hover:opacity-75"
                                    >
                                        WebCrafters
                                    </a>{' '}
                                    &bull; <span className="text-foreground font-medium">Executive Plans</span>
                                </p>
                            </div>
                        </div>

                        <div className="contact-item flex items-center gap-3 pt-2">
                            <a
                                href={portfolioData.profile.socials.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Vishesh Nagar GitHub"
                                className="glass-btn p-3 rounded-xl text-zinc-500 hover:text-foreground"
                            >
                                <Github className="w-4 h-4" />
                            </a>
                            <a
                                href={portfolioData.profile.socials.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Vishesh Nagar LinkedIn"
                                className="glass-btn p-3 rounded-xl text-zinc-500 hover:text-foreground"
                            >
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a
                                href={portfolioData.profile.socials.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Vishesh Nagar Instagram"
                                className="glass-btn p-3 rounded-xl text-zinc-500 hover:text-foreground"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Right Column: WhatsApp Formatted Inquiry Form */}
                    <SpotlightCard className="lg:col-span-7 contact-item p-6 sm:p-8 rounded-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 rounded-xl bg-foreground/5 border border-card-border">
                                <MessageCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-lg sm:text-xl font-bold">WhatsApp Project Inquiry</h3>
                                <p className="text-xs sm:text-sm text-zinc-500">
                                    Sends a formatted message directly to +91 7878314215
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="wa-name" className="block text-xs font-medium mb-1.5 text-zinc-500">
                                        Your Name *
                                    </label>
                                    <input
                                        id="wa-name"
                                        type="text"
                                        required
                                        placeholder="e.g. Rahul Sharma"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-background border border-card-border focus:border-foreground/50 focus:outline-none text-base sm:text-sm transition-colors"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="wa-contact" className="block text-xs font-medium mb-1.5 text-zinc-500">
                                        Phone or Email *
                                    </label>
                                    <input
                                        id="wa-contact"
                                        type="text"
                                        required
                                        placeholder="e.g. +91 98XXXXXXXX"
                                        value={formData.contact}
                                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-background border border-card-border focus:border-foreground/50 focus:outline-none text-base sm:text-sm transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="wa-service" className="block text-xs font-medium mb-1.5 text-zinc-500">
                                        Service Needed
                                    </label>
                                    <select
                                        id="wa-service"
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-background border border-card-border focus:border-foreground/50 focus:outline-none text-base sm:text-sm transition-colors"
                                    >
                                        {serviceOptions.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="wa-budget" className="block text-xs font-medium mb-1.5 text-zinc-500">
                                        Timeline / Budget (Optional)
                                    </label>
                                    <input
                                        id="wa-budget"
                                        type="text"
                                        placeholder="e.g. 2 weeks / Flexible"
                                        value={formData.budget}
                                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-background border border-card-border focus:border-foreground/50 focus:outline-none text-base sm:text-sm transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="wa-message" className="block text-xs font-medium mb-1.5 text-zinc-500">
                                    Project Details *
                                </label>
                                <textarea
                                    id="wa-message"
                                    rows={4}
                                    required
                                    placeholder="Tell me about your website, mobile app, or design requirements..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl bg-background border border-card-border focus:border-foreground/50 focus:outline-none text-base sm:text-sm transition-colors resize-y"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 px-6 rounded-full apple-primary-btn font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Send className="w-4 h-4" />
                                Send Formatted Message on WhatsApp
                            </button>
                        </form>

                        {submittedText && (
                            <div className="mt-5 p-4 rounded-xl bg-foreground/5 border border-card-border space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                                        <CheckCircle2 className="w-4 h-4" />
                                        WhatsApp message prepared
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-background border border-card-border hover:border-foreground/40 transition-colors cursor-pointer"
                                    >
                                        <Copy className="w-3.5 h-3.5" />
                                        {copied ? 'Copied' : 'Copy'}
                                    </button>
                                </div>
                                <pre className="text-xs text-zinc-500 whitespace-pre-wrap font-mono bg-background p-3 rounded-lg border border-card-border overflow-x-auto">
                                    {submittedText}
                                </pre>
                            </div>
                        )}
                    </SpotlightCard>
                </div>
            </div>
        </section>
    );
}
