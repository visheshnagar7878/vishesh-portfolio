'use client';

import { useRef, useState } from 'react';

interface SpotlightCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
    const [opacity, setOpacity] = useState(0);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse' || !cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -4;
        const ry = ((x / rect.width) - 0.5) * 4;

        setPos({ x, y });
        setTilt({ rx, ry });
        setOpacity(1);
    };

    const handlePointerLeave = () => {
        setOpacity(0);
        setTilt({ rx: 0, ry: 0 });
    };

    return (
        <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: opacity === 0 ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.12s ease-out',
            }}
            className={`relative overflow-hidden glass-panel hover:border-zinc-400/40 dark:hover:border-zinc-500/50 ${className}`}
        >
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, var(--spotlight-color), transparent 60%)`,
                }}
            />
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
}
