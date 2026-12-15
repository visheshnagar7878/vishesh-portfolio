import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';

export default function Footer() {
    return (
        <footer className="py-10 text-center text-gray-500 dark:text-gray-400 text-sm border-t border-card-border">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-3">
                <p className="font-medium text-foreground">
                    Made with ❤️ by {portfolioData.profile.name} &bull; Kota, Rajasthan
                </p>
                <p className="text-xs sm:text-sm">
                    Working with{' '}
                    <a
                        href={portfolioData.profile.organization.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-500 hover:underline font-medium"
                    >
                        WebCrafters
                    </a>{' '}
                    &amp; Agency: <span className="font-medium text-foreground">Executive Plans</span>
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-xs pt-1">
                    <Link href="/about" className="hover:text-purple-500 transition-colors">About</Link>
                    <Link href="/skills" className="hover:text-purple-500 transition-colors">Skills</Link>
                    <Link href="/projects" className="hover:text-purple-500 transition-colors">Projects</Link>
                    <Link href="/blog" className="hover:text-purple-500 transition-colors">Blog</Link>
                    <Link href="/contact" className="hover:text-purple-500 transition-colors">Contact</Link>
                </div>
                <p className="pt-2 text-xs opacity-60">
                    &copy; {new Date().getFullYear()} {portfolioData.profile.name}. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
