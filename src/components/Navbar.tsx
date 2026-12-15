'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Search } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import CommandPalette from './CommandPalette';
import { portfolioData } from '@/data/portfolio';

const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/skills' },
    { name: 'Education', href: '/education' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (docHeight > 0) {
                setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
            }
        };

        const handleGlobalKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setPaletteOpen((prev) => !prev);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('keydown', handleGlobalKey);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleGlobalKey);
        };
    }, []);

    return (
        <>
            <motion.header
                initial={{ y: -24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="fixed top-3 sm:top-4 left-0 w-full z-50 px-3 sm:px-6 pointer-events-none"
            >
                <div className="container mx-auto max-w-6xl pointer-events-auto">
                    {/* Dynamic Island Pill */}
                    <div className="relative glass-nav rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 flex justify-between items-center overflow-hidden gap-2">
                        <div
                            className="absolute bottom-0 left-0 h-[1.5px] bg-[#0071e3] dark:bg-[#2997ff] transition-[width] duration-150"
                            style={{ width: `${scrollProgress}%` }}
                        />

                        <Link
                            href="/"
                            className="text-sm sm:text-base font-bold tracking-tight hover:opacity-75 transition-opacity flex items-center gap-2 shrink-0"
                        >
                            <span>Vishesh Nagar</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="px-3 py-1.5 rounded-full text-xs font-medium text-zinc-500 dark:text-zinc-300 hover:text-foreground hover:bg-foreground/10 transition-colors"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Desktop Right Actions */}
                        <div className="hidden lg:flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setPaletteOpen(true)}
                                aria-label="Open Spotlight Search"
                                className="glass-btn px-3 py-1.5 rounded-full text-xs text-zinc-500 dark:text-zinc-300 inline-flex items-center gap-1.5 cursor-pointer"
                            >
                                <Search className="w-3.5 h-3.5" />
                                <span className="font-mono text-[11px]">⌘K</span>
                            </button>
                            <ThemeToggle />
                            <a
                                href={`https://wa.me/${portfolioData.profile.whatsappNumber}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="apple-primary-btn px-4 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1"
                            >
                                Contact
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                        </div>

                        {/* Mobile & Tablet Toggle */}
                        <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 shrink-0">
                            <button
                                type="button"
                                onClick={() => setPaletteOpen(true)}
                                aria-label="Open Spotlight Search"
                                className="glass-btn p-2 rounded-full text-foreground cursor-pointer"
                            >
                                <Search className="w-4 h-4" />
                            </button>
                            <ThemeToggle />
                            <button
                                type="button"
                                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                className="glass-btn p-2 rounded-full text-foreground cursor-pointer"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Dynamic Island Expanded Control Center Drawer (Mobile & Tablet) */}
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                className="lg:hidden mt-2 glass-nav rounded-[24px] p-3 shadow-2xl max-h-[75dvh] overflow-y-auto"
                            >
                                <nav className="grid grid-cols-2 gap-1.5">
                                    {navItems.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="text-sm font-medium py-2.5 px-3.5 rounded-2xl hover:bg-foreground/10 transition-colors"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </nav>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.header>

            <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
        </>
    );
}
