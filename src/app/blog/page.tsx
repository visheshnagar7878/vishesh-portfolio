import type { Metadata } from 'next';
import Blog from '@/components/Blog';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Blog & Insights | Kota Web Developer & Web Designer',
    description:
        'Read articles by Vishesh Nagar — Kota Web Developer, Flutter App Developer & Web Designer at WebCrafters and Executive Plans.',
};

export default function BlogPage() {
    return (
        <main className="min-h-screen pt-20">
            <Navbar />
            <Blog />
            <Footer />
        </main>
    );
}
