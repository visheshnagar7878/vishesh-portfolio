'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    ArrowUpRight,
    Sun,
    Moon,
    MessageCircle,
    Globe,
    Smartphone,
    Compass,
    X,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

interface CommandItem {
    id: string;
    label: string;
    group: 'Navigation' | 'Live Websites' | 'Actions';
    keywords: string;
    icon: React.ComponentType<{ className?: string }>;
    action: () => void;
}

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);

    const commands: CommandItem[] = useMemo(() => {
        const navItems: CommandItem[] = [
            { id: 'nav-home', label: 'Home', group: 'Navigation', keywords: 'home hero start', icon: Compass, action: () => router.push('/') },
            { id: 'nav-about', label: 'About & Capabilities', group: 'Navigation', keywords: 'about webcrafters executive plans', icon: Compass, action: () => router.push('/about') },
            { id: 'nav-skills', label: 'Skills & Tech Stack', group: 'Navigation', keywords: 'skills flutter dart react python', icon: Compass, action: () => router.push('/skills') },
            { id: 'nav-edu', label: 'Education & Certifications', group: 'Navigation', keywords: 'education imca kota university', icon: Compass, action: () => router.push('/education') },
            { id: 'nav-proj', label: 'Projects & Apps', group: 'Navigation', keywords: 'projects apps aapno college taskify', icon: Smartphone, action: () => router.push('/projects') },
            { id: 'nav-blog', label: 'Blog & SEO Insights', group: 'Navigation', keywords: 'blog articles kota web developer', icon: Compass, action: () => router.push('/blog') },
            { id: 'nav-contact', label: 'Contact & WhatsApp Form', group: 'Navigation', keywords: 'contact whatsapp hire', icon: MessageCircle, action: () => router.push('/contact') },
        ];

        const siteItems: CommandItem[] = portfolioData.projects
            .filter((p) => p.link)
            .map((p) => ({
                id: `site-${p.title}`,
                label: `${p.title}${p.agency ? ` (${p.agency})` : ''}`,
                group: 'Live Websites' as const,
                keywords: `${p.title} ${p.agency ?? ''} ${p.tech.join(' ')}`,
                icon: Globe,
                action: () => window.open(p.link, '_blank', 'noopener,noreferrer'),
            }));

        const actionItems: CommandItem[] = [
            {
                id: 'act-whatsapp',
                label: 'Chat on WhatsApp (+91 7878314215)',
                group: 'Actions',
                keywords: 'whatsapp chat message phone',
                icon: MessageCircle,
                action: () =>
                    window.open(
                        `https://wa.me/${portfolioData.profile.whatsappNumber}`,
                        '_blank',
                        'noopener,noreferrer'
                    ),
            },
            {
                id: 'act-webcrafters',
                label: 'Visit WebCrafters Organization',
                group: 'Actions',
                keywords: 'webcrafters organization agency',
                icon: ArrowUpRight,
                action: () =>
                    window.open(portfolioData.profile.organization.url, '_blank', 'noopener,noreferrer'),
            },
            {
                id: 'act-theme',
                label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
                group: 'Actions',
                keywords: 'theme dark light mode appearance',
                icon: theme === 'dark' ? Sun : Moon,
                action: () => toggleTheme(),
            },
        ];

        return [...siteItems, ...navItems, ...actionItems];
    }, [router, theme, toggleTheme]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return commands;
        return commands.filter(
            (c) =>
                c.label.toLowerCase().includes(q) ||
                c.keywords.toLowerCase().includes(q) ||
                c.group.toLowerCase().includes(q)
        );
    }, [commands, query]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
            } else if (e.key === 'Enter' && filtered[activeIndex]) {
                e.preventDefault();
                filtered[activeIndex].action();
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, filtered, activeIndex, onClose]);

    const runCommand = (item: CommandItem) => {
        item.action();
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="fixed inset-0 z-[60] flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/60 backdrop-blur-md"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: -12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -12 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="w-full max-w-xl glass-nav rounded-[24px] overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                        data-lenis-prevent
                    >
                        {/* Search Input */}
                        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-card-border">
                            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                            <input
                                type="text"
                                autoFocus
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActiveIndex(0);
                                }}
                                placeholder="Search websites, pages, or actions..."
                                className="w-full bg-transparent text-base sm:text-sm text-foreground placeholder:text-zinc-500 focus:outline-none"
                            />
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close Spotlight"
                                className="p-1.5 rounded-full hover:bg-foreground/10 text-zinc-400 cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Results */}
                        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
                            {filtered.length === 0 ? (
                                <p className="py-8 text-center text-sm text-zinc-500">
                                    No matching commands found.
                                </p>
                            ) : (
                                filtered.map((item, idx) => {
                                    const Icon = item.icon;
                                    const isSelected = idx === activeIndex;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onMouseEnter={() => setActiveIndex(idx)}
                                            onClick={() => runCommand(item)}
                                            className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                                                isSelected
                                                    ? 'bg-[#0071e3] text-white'
                                                    : 'text-foreground hover:bg-foreground/5'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <Icon className="w-4 h-4 shrink-0 opacity-80" />
                                                <span className="truncate font-medium">{item.label}</span>
                                            </div>
                                            <span
                                                className={`text-[11px] shrink-0 ${
                                                    isSelected ? 'text-white/80' : 'text-zinc-500'
                                                }`}
                                            >
                                                {item.group}
                                            </span>
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        <div className="px-4 py-2.5 border-t border-card-border flex items-center justify-between text-[11px] text-zinc-500">
                            <span>Spotlight Quick Launcher</span>
                            <span className="hidden sm:inline">ESC to close &bull; Enter to open</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
