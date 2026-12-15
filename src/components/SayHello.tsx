'use client';

import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

export default function SayHello() {
    const [clicks, setClicks] = useState(0);

    const handleClick = () => {
        setClicks((prev) => prev + 1);

        confetti({
            particleCount: 60,
            spread: 70,
            origin: { y: 0.75 },
            zIndex: 1000,
        });
    };

    return (
        <div className="mt-8 text-center">
            <button
                type="button"
                onClick={handleClick}
                className="glass-btn px-7 py-3.5 rounded-2xl font-semibold text-sm inline-flex items-center gap-2.5 cursor-pointer"
            >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Send Applause</span>
                {clicks > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-purple-500/20 text-purple-400">
                        {clicks}
                    </span>
                )}
            </button>
        </div>
    );
}
