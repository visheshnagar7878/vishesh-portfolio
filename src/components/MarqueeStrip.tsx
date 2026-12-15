'use client';

const items = [
    'Krishna Sheeshmahal',
    'Shree Kalyan Hospital',
    'Aryan Heights',
    'Bhavya Computer Classes',
    'Executive Plans',
    'WebCrafters',
    'Aapno College App',
    'Taskify App',
    'Kota, Rajasthan',
];

export default function MarqueeStrip() {
    return (
        <div className="relative w-full border-y border-card-border bg-card/50 py-3.5 overflow-hidden select-none">
            <div className="animate-marquee">
                {[0, 1].map((dup) => (
                    <div key={dup} className="flex items-center shrink-0">
                        {items.map((item, idx) => (
                            <span
                                key={`${dup}-${idx}`}
                                className="inline-flex items-center gap-6 px-6 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 whitespace-nowrap"
                            >
                                <span>{item}</span>
                                <span className="w-1 h-1 rounded-full bg-zinc-500/50" />
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
