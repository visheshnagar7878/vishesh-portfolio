'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function FloatingActions() {
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setShowTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
            {showTop && (
                <button
                    type="button"
                    aria-label="Scroll to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="glass-btn p-3 rounded-full text-foreground shadow-lg cursor-pointer"
                >
                    <ArrowUp className="w-4 h-4" />
                </button>
            )}

            <a
                href={`https://wa.me/${portfolioData.profile.whatsappNumber}?text=${encodeURIComponent(
                    'Hi Vishesh! I visited your portfolio and would like to discuss a project.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="glass-btn flex items-center gap-2 px-4 py-2.5 rounded-full text-foreground font-medium text-xs sm:text-sm shadow-lg"
            >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">WhatsApp</span>
            </a>
        </div>
    );
}
